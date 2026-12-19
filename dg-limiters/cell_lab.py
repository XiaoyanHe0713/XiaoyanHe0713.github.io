"""Two small experiments for a conservative cell limiter.

Run with 'python cell_lab.py'. Requires NumPy and no input files.
The arrays are synthetic. This script does not integrate a flow in time.
"""
from dataclasses import dataclass

import numpy as np


CELLS = {
    "unchanged": [1, 2, 3],
    "pair": [-1, 3],
    "mixed": [-1, -0.5, 0.1, 0.9, 2],
    "spread": [-1, -0.1, -0.01, -0.001, 0.002, 0.02, 0.2, 2],
    "one peak": [-1] * 15 + [16],
}
TOL = 1e-10
MAX_CALLS = 1000
RIDGE = 1e-6
RADIUS = 10.0


def simplex_reference(data):
    """Independent optimum of min ||x-data||^2 with x >= 0 and fixed sum."""
    v = np.sort(data)[::-1]
    thresholds = (np.cumsum(v) - data.sum()) / np.arange(1, v.size + 1)
    last = np.flatnonzero(v > thresholds)[-1]  # assumes positive total
    return np.maximum(0.0, data - thresholds[last])


def propose(history):
    """Ridge-regularized type-II Anderson step for equally weighted samples."""
    y, d = history[-1]
    # Each column contains a difference between successive accepted iterates.
    u, f = [np.diff(np.column_stack(items), axis=1) for items in zip(*history)]
    scales = np.linalg.norm(f, axis=0)
    if np.min(scales) <= 1e-14:  # absolute cutoff for this exercise's scale
        return None
    lhs = np.vstack([f, np.sqrt(RIDGE) * np.diag(scales)])
    rhs = np.concatenate([d, np.zeros(scales.size)])
    xi, _, rank, _ = np.linalg.lstsq(lhs, rhs, rcond=None)
    if rank < scales.size:
        return None
    correction = (u + f) @ xi
    length = np.linalg.norm(correction)
    if length == 0 or not np.isfinite(length):
        return None
    cap = min(1.0, RADIUS * np.linalg.norm(d) / length)
    return y + d - cap * correction


@dataclass
class Run:
    x: np.ndarray
    calls: int
    rejected: int
    residual: float
    contracted: bool


def solve(data, memory):
    """Davis-Yin with unit step. A memory of zero selects plain iteration."""
    mean = data.mean()
    if not np.isfinite(data).all() or mean <= 0:
        raise ValueError("This lab assumes finite samples and a positive mean.")
    calls = rejected = 0

    def evaluate(y):
        nonlocal calls
        if calls >= MAX_CALLS:
            raise RuntimeError("Map budget exhausted. Record a failed solve.")
        calls += 1
        a = y + (mean - y.mean())                    # fixed mean
        b = np.maximum(0.0, 2 * a - y - (a - data))  # physical floor
        return a, b - a

    history = []
    y = data.copy()
    a, d = evaluate(y)
    while np.max(np.abs(d)) > TOL:
        history.append((y, d))
        history = history[-(memory + 1):]
        if len(history) >= 2:
            trial = propose(history)
            if trial is not None:
                trial_a, trial_d = evaluate(trial)
                if np.linalg.norm(trial_d) <= np.linalg.norm(d):
                    y, a, d = trial, trial_a, trial_d  # reuse the test call
                    continue
                rejected += 1
            history.clear()  # restart after a skipped or rejected trial
        y = y + d
        a, d = evaluate(y)

    # Contract A toward its mean only when needed. The shifted form
    # evaluates the smallest corrected sample as exactly zero.
    low = a.min()
    x = (a - low) * (mean / (mean - low)) if low < 0 else a.copy()
    return Run(x, calls, rejected, np.max(np.abs(d)), low < 0)


def task_a():
    print("A. Calls include the initial evaluation and rejected proposals.")
    print("cell          plain    AA    AA rejected")
    records = {"plain": [], "AA": []}
    for name, samples in CELLS.items():
        data = np.array(samples, dtype=float)
        reference = simplex_reference(data)
        for label, memory in [("plain", 0), ("AA", 3)]:
            run = solve(data, memory)
            error = np.max(np.abs(run.x - reference))
            mean_error = abs(run.x.mean() - data.mean())
            negative = max(0.0, -run.x.min())
            if not (run.residual <= TOL and mean_error <= 1e-12
                    and negative == 0 and error <= 1e-8):
                raise ArithmeticError(f"{name}, {label} failed the audit")
            records[label].append((run, mean_error, negative, error))
        plain = records["plain"][-1][0]
        aa = records["AA"][-1][0]
        print(f"{name:12} {plain.calls:6} {aa.calls:5} {aa.rejected:10}")

    for label, rows in records.items():
        runs, means, negatives, errors = zip(*rows)
        print(f"{label}: {sum(r.calls for r in runs)} calls, "
              f"{sum(r.rejected for r in runs)} rejected, "
              f"{sum(r.contracted for r in runs)} final contractions")
        print(f"  maxima: residual {max(r.residual for r in runs):.3g}, "
              f"mean error {max(means):.3g}, negativity {max(negatives):.3g}, "
              f"solution error {max(errors):.3g}")


def task_b():
    print("\nB. Own squared cost versus maximum endpoint density error.")
    print("    c    own cost    flat truth    sloping truth")
    original = np.array([[1, 0, -0.1], [1, 0, 1.9]])
    flat = np.array([1.0, 1.0])
    sloping = np.array([1.12, 0.88])
    for c in [-0.6, 0.0, 0.6]:
        metric = np.array([[1, 0, c], [0, 1, 0], [c, 0, 1]])
        w = np.array([-0.2 * c, 0, 0.2])  # analytic minimum for these floors
        repaired = original + np.stack([w, -w])
        rho, momentum, energy = repaired.T
        internal = energy - momentum**2 / (2 * rho)
        defect = np.max(np.abs(repaired.mean(axis=0) - original.mean(axis=0)))
        if not (defect <= 1e-14 and rho.min() >= 0.4 and internal.min() >= 0.1):
            raise ArithmeticError(f"Constraint check failed for c={c}")
        cost = w @ metric @ w
        flat_error = np.max(np.abs(rho - flat))
        slope_error = np.max(np.abs(rho - sloping))
        print(f"{c:5.1f} {cost:11.4f} {flat_error:13.2f} {slope_error:16.2f}")


if __name__ == "__main__":
    print("NumPy", np.__version__)
    task_a()
    task_b()
