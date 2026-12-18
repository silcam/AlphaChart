import { ObjectId } from "bson";
import { BSON } from "mongodb";
import { expect, test } from "vitest";

// The server and client import ObjectId from "bson" directly, while the mongodb
// driver depends on bson itself. If the two are on different major versions, the
// driver throws BSONVersionError on every query that contains one of our ids,
// and typechecking does not notice. Upgrade "mongodb" (package.json) and "bson"
// (client/package.json) together. This serializes without needing a database.
test("the mongodb driver accepts ObjectIds from our bson dependency", () => {
  const _id = new ObjectId("5d4c38e158e6dbb33d7d7b12");
  const roundTripped = BSON.deserialize(BSON.serialize({ _id }));
  expect(roundTripped._id.toHexString()).toBe(_id.toHexString());
});
