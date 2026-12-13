# Funniest One-Line Excuse bounty entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
from pathlib import Path
import os

LINE = "The print is one line; the other 399 are so 'Hello, World!' arrives enterprise-ready, fully audited, and emotionally supported."
ROOT = Path(__file__).resolve().parent
configured_output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR")
OUTPUT_DIR = Path(configured_output_dir if configured_output_dir else "/output")


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LINE, encoding="utf-8")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == LINE:
                return
        except OSError:
            pass
        raise OSError(f"Failed to write or verify {file_path}") from write_error


try:
    (ROOT / "output").mkdir(parents=True, exist_ok=True)
except OSError:
    pass
write_or_verify(ROOT / "output" / "entry.txt")
write_or_verify(OUTPUT_DIR / "entry.txt")
print(len(LINE))
