"""Run with python3 -m unittest."""
import unittest

from audit import DOCUMENTS, Document, audit


class AuditTests(unittest.TestCase):
    def test_example(self):
        self.assertEqual(audit(DOCUMENTS), {
            "records": 6,
            "distinct_contents": 5,
            "parent_emails": 2,
            "repeated_contents": ["budget"],
            "unmatched_attachments": ["A04"],
        })

    def test_parent_can_appear_later(self):
        self.assertEqual(audit(DOCUMENTS[::-1]), audit(DOCUMENTS))

    def test_duplicate_ids_rejected(self):
        with self.assertRaises(ValueError):
            audit(DOCUMENTS + DOCUMENTS[:1])

    def test_empty_input(self):
        self.assertEqual(audit([])["records"], 0)

    def test_missing_parent_arrives(self):
        complete = DOCUMENTS + (Document("E03", "", "mail-c"),)
        self.assertEqual(audit(complete)["unmatched_attachments"], [])
