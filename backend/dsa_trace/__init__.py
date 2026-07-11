"""dsa_trace: tiny instrumentation library for visualising DSA algorithms.

Import what you need in your practice scripts::

    from dsa_trace import Tracer, algorithm
"""

from .metadata import AlgorithmMeta, Complexity, algorithm
from .tracer import Step, Tracer

__all__ = ["Tracer", "Step", "algorithm", "AlgorithmMeta", "Complexity"]
