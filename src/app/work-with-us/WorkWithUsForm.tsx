"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const inputClass =
  "w-full rounded-md bg-[#f5f5f5] px-4 py-3 text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#e0672a]";

export default function WorkWithUsForm() {
  const router = useRouter();
  const [fileName, setFileName] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const lines = [
      `Organization Name: ${data.get("organization") || "—"}`,
      `Name: ${data.get("firstName")} ${data.get("lastName")}`,
      `Email: ${data.get("email")}`,
      `Website: ${data.get("website")}`,
      `EIN: ${data.get("ein") || "—"}`,
      "",
      "Project:",
      String(data.get("project") || "—"),
    ];

    if (fileName) {
      lines.push("", `Note: please attach "${fileName}" before sending.`);
    }

    const subject = encodeURIComponent(
      `Work with us: ${data.get("organization") || data.get("firstName")}`,
    );
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:contactus@sepheid.org?subject=${subject}&body=${body}`;
    router.push("/work-with-us/thank-you");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <label htmlFor="organization" className="block text-lg text-[#1a1a1a]">
          Organization Name
        </label>
        <input id="organization" name="organization" type="text" className={`mt-2 ${inputClass}`} />
      </div>

      <div>
        <p className="text-lg text-[#1a1a1a]">Name</p>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="block text-base text-[#1a1a1a]">
              First Name <span className="text-sm text-[#5a5a5a]">(required)</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              className={`mt-2 ${inputClass}`}
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-base text-[#1a1a1a]">
              Last Name <span className="text-sm text-[#5a5a5a]">(required)</span>
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              className={`mt-2 ${inputClass}`}
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-lg text-[#1a1a1a]">
          Email <span className="text-sm text-[#5a5a5a]">(required)</span>
        </label>
        <input id="email" name="email" type="email" required className={`mt-2 ${inputClass}`} />
      </div>

      <div>
        <label htmlFor="website" className="block text-lg text-[#1a1a1a]">
          Website <span className="text-sm text-[#5a5a5a]">(required)</span>
        </label>
        <input
          id="website"
          name="website"
          type="url"
          required
          placeholder="http://"
          className={`mt-2 ${inputClass} bg-white`}
        />
      </div>

      <div>
        <label htmlFor="ein" className="block text-lg text-[#1a1a1a]">
          EIN
        </label>
        <input id="ein" name="ein" type="text" className={`mt-2 ${inputClass}`} />
      </div>

      <div>
        <label htmlFor="project" className="block text-lg text-[#1a1a1a]">
          What project do you have in mind?
        </label>
        <p className="mt-1 text-sm text-[#5a5a5a]">
          Type a brief description of what you would like to achieve
        </p>
        <textarea id="project" name="project" rows={6} className={`mt-2 ${inputClass}`} />
      </div>

      <div>
        <label htmlFor="file" className="block text-lg text-[#1a1a1a]">
          Supporting Documentation
        </label>
        <p className="mt-1 text-sm text-[#5a5a5a]">
          Please upload any files you think will assist us in understanding your project. PDF and
          DOCx are preferred.
        </p>
        <label
          htmlFor="file"
          className="mt-4 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed border-[#8a8a8a] py-12 text-[#1a1a1a]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl leading-none">
            +
          </span>
          <span>{fileName ?? "Add a File"}</span>
        </label>
        <input
          id="file"
          name="file"
          type="file"
          className="hidden"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-[#1a1a1a]">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4" />
        Consent to receive email updates about Sepheid&apos;s Generative AI Strategy for the
        Association program.
      </label>

      <button
        type="submit"
        className="self-start rounded-full bg-[#e0672a] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
      >
        Submit
      </button>
    </form>
  );
}
