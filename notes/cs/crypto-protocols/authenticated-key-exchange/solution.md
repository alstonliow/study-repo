<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-4-q6" status="draft"}
Let $M$ be the attacker, with its own certificate $\mathrm{cert}_M$ and signing key. Alice starts a session intending to talk to $M$.

1. Alice sends $(g^a,\mathrm{cert}_{\mathrm{alice}},S_{\mathrm{alice}}(g^a))$, addressed to $M$.
2. $M$ forwards this message unchanged to Bank. Bank sees a valid certificate and a valid signature on $g^a$, so it believes Alice is the caller. It replies with $(g^b,\mathrm{cert}_{\mathrm{bank}},S_{\mathrm{bank}}(g^a,g^b))$.
3. $M$ blocks Bank's reply, keeps $g^b$, and sends Alice $(g^b,\mathrm{cert}_M,S_M(g^a,g^b))$. $M$ can produce this signature since it signs under its own key. Alice verifies $\mathrm{cert}_M$ and the signature and accepts, believing she talks to $M$.
4. Alice computes $k=H(g^{ab},\text{``alice''})$ and Bank computes $H(g^{ab},\text{id from cert}_{\mathrm{alice}})$, the same key. Both sides finish successfully, but Bank thinks its partner is Alice while Alice thinks hers is $M$.

$M$ never learns $k$, but it has bound Alice's session to a different identity than she believes: money or data she sends over the channel, meant for $M$'s service, reaches Bank under her account, or the other way round. The fix is to include the partner's identity in what is signed, for instance $S_{\mathrm{alice}}(g^a,g^b,\text{id}_{\mathrm{bank}})$ and $S_{\mathrm{bank}}(g^a,g^b,\text{id}_{\mathrm{alice}})$, so that a relayed signature does not verify for a different peer.
:::
