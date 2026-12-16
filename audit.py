"""Demonstrate why the counting rule matters in an eDiscovery report.

Run with Python 3.9+ using python3 audit.py. All records are synthetic.
A family is a parent email plus any attachments linked to that email.
"""

from collections import Counter
from typing import NamedTuple


class Document(NamedTuple):
    doc_id: str
    parent: str
    content: str  # Short labels stand in for hashes of file contents.


DOCUMENTS = (
    Document("E01", "", "mail-a"),
    Document("A01", "E01", "budget"),
    Document("A02", "E01", "notes"),
    Document("E02", "", "mail-b"),
    Document("A03", "E02", "budget"),
    Document("A04", "E03", "plan"),
)


def audit(documents):
    """Count records, distinct contents, and complete parent groups."""
    ids = [doc.doc_id for doc in documents]
    if len(ids) != len(set(ids)):
        raise ValueError("Document IDs must be unique.")
    parents = {doc.doc_id for doc in documents if not doc.parent}
    missing = [doc.doc_id for doc in documents if doc.parent and doc.parent not in parents]
    contents = Counter(doc.content for doc in documents)
    return {
        "records": len(ids),
        "distinct_contents": len(contents),
        "parent_emails": len(parents),
        "repeated_contents": sorted(key for key, count in contents.items() if count > 1),
        "unmatched_attachments": missing,
    }


if __name__ == "__main__":
    for metric, value in audit(DOCUMENTS).items():
        print(f"{metric}: {value}")
