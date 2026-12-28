import { Fragment } from "react";

const RE = /([a-z]+@(?:torkara|cenqal)\.com)/g;

/** Renders text and turns Tòrkárà / Cenqal email addresses into mailto links. */
export function MailText({ text }: { text: string }) {
  return (
    <>
      {text.split(RE).map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} className="font-extrabold text-brand" href={`mailto:${part}`}>
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
