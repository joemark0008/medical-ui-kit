---
'@joemark0008/medkit': minor
---

patient-search-dialog: command-palette design of patient-search. A trigger button naming the selected patient (or "Search patients") with a Ctrl/⌘ K hint opens the shadcn CommandDialog holding the base search, with the same controlled contract (the consumer owns the query and results; rows, loading, empty and Recent states come from patient-search) plus open/onOpenChange, selected and shortcut (a letter or false). Picking closes the dialog and returns focus to the trigger. Default/secondary/ghost trigger looks and dense.
