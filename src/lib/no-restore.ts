// Back or a reload puts old values back in form controls while the page's scripts start over, so the two would disagree.
// A control that says nothing is not restored. Buttons too: Firefox puts back whether a script had disabled one.
// A control that only CSS reads says autocomplete="on" where it is written.
// Script and style text is kept as is: it can hold the same words, and its CSP hash must still match.
const controls = /(<(script|style)\b[\s\S]*?<\/\2>)|<(input|select|textarea|button)\b(?![^>]*\sautocomplete=)/g;

export const noRestore = (html: string): string => html.replace(controls, (_, kept, _tag, control) => kept ?? `<${control} autocomplete="off"`);
