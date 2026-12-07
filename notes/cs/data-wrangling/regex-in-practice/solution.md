<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-aaa-endings-code" status="draft"}
```{.bash}
aaa_endings() {
    tr '[:upper:]' '[:lower:]' < "$1" |
        grep -E '^([^a]*a){3}' |          # at least three a's
        grep -v "'s\$" |
        sed -E 's/.*(..)$/\1/' |          # keep the last two characters
        sort | uniq -c |
        sort -k1,1nr -k2,2 |
        head -n "$2" |
        awk '{ print $1, $2 }'
}
```

Lowering the case first lets one pattern match `a` and `A`. The pattern `^([^a]*a){3}` matches a prefix containing exactly three `a`s; it is enough that such a prefix exists (@def-practical-regex). The greedy `.*` in `sed` takes as much as it can while leaving two characters for the group (@def-greedy-lazy). Here `apple` and `salsa` have too few `a`s and `Alabama's` ends in `'s`, leaving seven words.
:::
