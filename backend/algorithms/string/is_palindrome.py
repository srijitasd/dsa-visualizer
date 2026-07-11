"""Valid Palindrome — two pointers walking inward from both ends."""

from dsa_trace import Tracer, algorithm


@algorithm(
    name="Valid Palindrome",
    category="string",
    complexity={"time": "O(n)", "space": "O(1)"},
    tags=["two-pointers", "string"],
    default_input="racecar",
)
def run(s: str, t: Tracer) -> bool:
    chars = list(s)
    lo, hi = 0, len(chars) - 1
    t.snapshot(chars, structure="string", pointer={"lo": lo, "hi": hi},
               note="compare ends, move inward")
    while lo < hi:
        t.snapshot(chars, structure="string", pointer={"lo": lo, "hi": hi},
                   compare=[lo, hi], note=f"'{chars[lo]}' vs '{chars[hi]}'")
        if chars[lo] != chars[hi]:
            t.snapshot(chars, structure="string", mismatch=[lo, hi],
                       note="mismatch -> not a palindrome")
            return False
        t.snapshot(chars, structure="string", match=[lo, hi], note="match")
        lo += 1
        hi -= 1
    t.snapshot(chars, structure="string", match=list(range(len(chars))),
               note="palindrome!")
    return True
