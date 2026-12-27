<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Book architecture
- Render the book as one continuous document; exercises, tracing and certificates stay in the same reading flow so readers never need page-turn navigation.
- Keep the chapter assessments and completion rules in shared data/helpers; the certificate uses only the four chapter assessment scores to avoid unrelated legacy quiz scores unlocking it.
- Use native print pagination for whole-book PDF saving and an isolated certificate print stylesheet to prevent large canvas exports from truncating long books.
