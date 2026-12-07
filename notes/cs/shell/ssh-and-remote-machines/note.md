---
title: "SSH and Remote Machines"
sources: [missing26-2]
requires: [cs/shell/streams-and-pipes]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 "Remote Machines" (ssh, keys, copying files, ssh config), with port forwarding from its exercises; in our own wording, examples our own. -->

Much programming now happens on machines we never sit in front of: servers, cloud machines, a lab's GPU box. SSH gives us the familiar shell on such a machine over an encrypted connection, and because it carries stdin and stdout it fits into pipelines like any other command.

::: {#def-ssh .definition name="ssh"}

`ssh user@host` opens an interactive shell as `user` on the machine `host`. `ssh user@host cmd` runs `cmd` on the remote machine instead, with its stdin, stdout and stderr connected to the local `ssh` process, and returns its exit status.

:::

::: {#exm-ssh-pipe .example name="Which side runs what"}

`ssh alice@server ls | wc -l` runs `ls` on the server and `wc` locally: the local shell sees the unquoted `|` and builds the pipeline itself. `ssh alice@server 'ls | wc -l'` passes the whole quoted string to the remote shell, so both programs run on the server and only the count travels back.

:::

::: {#def-ssh-keys .definition name="Key-based authentication"}

A *key pair* consists of a private key, kept secret on the client (e.g. `~/.ssh/id_ed25519`), and a public key (`~/.ssh/id_ed25519.pub`). The server lets in any client that proves possession of a private key whose public key is listed in the user's `~/.ssh/authorized_keys` on the server; the proof is a signature on fresh data, so the private key never leaves the client (@sec-cs-crypto-protocols-identification-protocols).

- `ssh-keygen -t ed25519` creates a key pair, optionally protecting the private key with a passphrase;
- `ssh-copy-id user@host` appends the public key to the server's `authorized_keys`;
- `ssh-agent` holds decrypted private keys in memory, so the passphrase is typed once per session.

:::

Keys are both safer than passwords (nothing secret is sent to the server, and there is nothing to guess) and more convenient (no password to type). The private key file is effectively a password and must never be shared.

Files travel over the same connection: `scp local host:remote` copies a file, and `rsync -av src/ host:dst/` copies a directory tree but transfers only files that changed, so a repeated copy is fast and an interrupted one can resume.

::: {#def-ssh-config .definition name="SSH client configuration"}

`~/.ssh/config` declares hosts and their settings, read by `ssh` and by the tools built on it (`scp`, `rsync`, `git`):

```bash
Host vm
    User alice
    HostName 172.16.174.141
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
    LocalForward 9999 localhost:8888
```

After this, `ssh vm` means `ssh -p 2222 -i ~/.ssh/id_ed25519 alice@172.16.174.141` with the port forwarding below. A `Host` line may use wildcards (`Host *.mit.edu`).

:::

::: {#def-port-forwarding .definition name="Local port forwarding"}

`ssh -L 9999:localhost:8888 host` listens on port $9999$ of the local machine and sends every connection made to it through the SSH connection to `host`, which connects to `localhost:8888` *as seen from `host`*. A web server bound to port $8888$ on the remote machine thereby appears at `http://localhost:9999` locally, without opening any port to the internet. `-N` (run no remote command) and `-f` (go to the background) turn this into a pure background tunnel.

:::

::: {#fig-ssh-and-remote-machines-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (0,0) rectangle (3.8,2); \node[lab] at (1.9,1.7) {laptop};
\node[box] (br) at (1.0,0.7) {browser};
\node[hl box] (lp) at (2.9,0.7) {:9999};
\draw[regionB] (6.4,0) rectangle (10.2,2); \node[lab] at (8.3,1.7) {server \texttt{host}};
\node[box] (sd) at (7.3,0.7) {\texttt{sshd}};
\node[box] (web) at (9.3,0.7) {:8888};
\draw[->] (br) -- (lp);
\draw[->, emph] (lp) -- node[lab, above] {encrypted SSH} (sd);
\draw[->] (sd) -- (web);
\end{tikzpicture}
\end{center}
```

`ssh -L 9999:localhost:8888 host`: a connection to local port $9999$ is carried through the SSH connection and opened on the server as a connection to its own port $8888$

:::

A long job on a remote machine should survive a dropped connection; running it inside a terminal multiplexer on the server does this (@def-tmux).
