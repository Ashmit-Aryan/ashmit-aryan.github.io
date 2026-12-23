import { expect, it } from "vitest";
import config from "../../public/admin/config.json";
import { dispatches } from "@/content/dispatches";

type Field = { name: string; required?: boolean; root?: boolean; fields?: Field[]; field?: Field };

const files = import.meta.glob<unknown>("../content/site/*.json", {
  eager: true,
  import: "default",
});

// A key without a form field is dropped on the next save, and a missing one breaks the page.
function check(value: unknown, fields: Field[]) {
  const record = value as Record<string, unknown>;
  const names = fields.map((field) => field.name);
  expect(names).toEqual(expect.arrayContaining(Object.keys(record)));
  for (const { name, required, fields: children, field: item } of fields) {
    if (required !== false) expect(record[name], name).toBeTruthy();
    if (item) expect(record[name], name).toEqual((record[name] as unknown[]).map(String));
    if (children) (record[name] as unknown[]).forEach((item) => check(item, children));
  }
}

it("has a form for every content file", () => {
  expect(config.singletons.map((form) => form.file.replace("src", "..")).sort()).toEqual(
    Object.keys(files).sort(),
  );
});

it.each(config.singletons)("$file matches its form", ({ file, fields }) => {
  const value = files[file.replace("src", "..")];
  const [first] = fields as Field[];
  check(first?.root ? { [first.name]: value } : value, fields);
});

it.each(dispatches)("post $slug has its details", (post) => {
  for (const key of ["id", "date", "time", "title", "summary"] as const) {
    expect(post[key], key).toEqual(expect.any(String));
  }
  expect(post.date).toMatch(/^\d{4}\.\d{2}\.\d{2}$/);
  expect(post.tags).toEqual(expect.any(Array));
});
