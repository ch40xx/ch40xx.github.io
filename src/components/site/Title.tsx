import { Fragment } from "react";

// Lets a title like "One/Two/Three" break after a slash. Chrome won't by itself.
export default function Title({ children }: { children: string }) {
  return children.split("/").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          /<wbr />
        </>
      )}
      {part}
    </Fragment>
  ));
}
