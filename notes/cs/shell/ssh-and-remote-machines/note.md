---
title: "SSH and Remote Machines"
sources: [missing26-2]
requires: [cs/shell/streams-and-pipes]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 (ssh, keys, scp and rsync, ssh config, port forwarding); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-ssh to cmd-ssh, exm-ssh-pipe to pit-ssh-remote-pipe, def-ssh-keys to cpt-ssh-keys, def-ssh-config to cpt-ssh-config, def-port-forwarding to cpt-port-forwarding. The session ses-ssh-demo runs only what needs no server (`ssh -G`, `ssh-keygen`), real output, OpenSSH on macOS; no connection was made. -->

Much programming now happens on machines we never sit in front of: servers, cloud machines, a lab's GPU box. SSH gives us the familiar shell on such a machine over an encrypted connection, and because it carries stdin and stdout it fits into pipelines like any other command.

## Concepts

::: {#cpt-ssh-keys .concept name="Key-based authentication"}

A *key pair* consists of a private key, kept secret on the client (e.g. `~/.ssh/id_ed25519`), and a public key (`~/.ssh/id_ed25519.pub`). The server lets in any client that proves possession of a private key whose public key is listed in the user's `~/.ssh/authorized_keys` on the server; the proof is a signature on fresh data, so the private key never leaves the client (@sec-cs-crypto-protocols-identification-protocols). `ssh-agent` holds decrypted private keys in memory, so a passphrase is typed once per session.

Keys are both safer than passwords (nothing secret is sent to the server, and there is nothing to guess) and more convenient. The private key file is effectively a password and must never be shared.

:::

::: {#cpt-ssh-config .concept name="SSH client configuration"}

`~/.ssh/config` declares hosts and their settings, read by `ssh` and by the tools built on it (`scp`, `rsync`, `git`). A `Host` block gives a short name to a `User`, `HostName`, `Port`, `IdentityFile` and forwardings, and may use wildcards (`Host *.mit.edu`). After the block in the session below, `ssh vm` means `ssh -p 2222 -i ~/.ssh/id_ed25519 alice@172.16.174.141` plus the forwarding.

:::

::: {#cpt-port-forwarding .concept name="Local port forwarding"}

`ssh -L 9999:localhost:8888 host` listens on port 9999 of the local machine and sends every connection made to it through the SSH connection to `host`, which connects to `localhost:8888` *as seen from `host`*. A web server bound to port 8888 on the remote machine thereby appears at `http://localhost:9999` locally, without opening any port to the internet.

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


## Commands

::: {#cmd-ssh .command name="ssh"}

`ssh [<user>@]<host> [<cmd>]` opens an interactive shell on the machine `host`, or runs `cmd` there with its stdin, stdout and stderr connected to the local `ssh` process and returns its exit status.

`-L <lport>:<host>:<rport>`
: forward a local port (@cpt-port-forwarding)

`-N`, `-f`
: run no remote command; go to the background (together: a pure tunnel)

`-i <keyfile>`, `-p <port>`
: choose the key and the port

`-G`
: print the settings that would be used for the host and exit, without connecting

:::

::: {#cmd-ssh-keygen .command name="ssh-keygen, ssh-copy-id"}

`ssh-keygen -t ed25519` creates a key pair, optionally protecting the private key with a passphrase (@cpt-ssh-keys). `ssh-copy-id <user>@<host>` appends the public key to the server's `authorized_keys`.

`-f <file>`, `-N '<passphrase>'`, `-C <comment>`
: file name, passphrase (empty for none), comment

:::

::: {#cmd-scp-rsync .command name="scp, rsync"}

`scp <local> <host>:<remote>` copies a file; `rsync -av <src>/ <host>:<dst>/` copies a directory tree but transfers only files that changed, so a repeated copy is fast and an interrupted one can resume.

:::

## Walkthrough

::: {#ses-ssh-demo .session name="Configuration and keys without a server"}

The file `config` gives the host `vm` its settings. `ssh -G` prints the result without connecting anywhere (@cpt-ssh-config), and `ssh-keygen` creates a key pair in the current directory:

```
$ cat config
Host vm
    User alice
    HostName 172.16.174.141
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
    LocalForward 9999 localhost:8888
$ ssh -T -F config -G vm | grep -E '^(user|hostname|port|identityfile|localforward) '
user alice
hostname 172.16.174.141
port 2222
localforward 9999 [localhost]:8888
identityfile ~/.ssh/id_ed25519
$ ssh-keygen -q -t ed25519 -N '' -C demo -f key
$ ls key key.pub
key
key.pub
$ cut -d' ' -f1,3 key.pub
ssh-ed25519 demo
$ ls -l key | cut -c1-10
-rw-------
```

The private key `key` is readable by its owner only (`-rw-------`); `ssh` refuses a private key with wider permissions. The public key is one line, the key type followed by the key and a comment; only this file is copied to servers.

:::

## Pitfalls

::: {#pit-ssh-remote-pipe .pitfall name="Which side runs the pipe"}

`ssh alice@server ls | wc -l` runs `ls` on the server and `wc` locally: the local shell sees the unquoted `|` and builds the pipeline itself. `ssh alice@server 'ls | wc -l'` passes the whole quoted string to the remote shell, so both programs run on the server and only the count travels back (@cpt-pipe).

:::

::: {#pit-private-key-shared .pitfall name="Sharing the private key"}

Copy only `id_ed25519.pub` to servers and services. Anyone holding the private file can log in as you.

:::

::: {#pit-job-dies-with-connection .pitfall name="A long job in a bare SSH session"}

A dropped connection hangs up the shell and its jobs. Run long jobs inside a terminal multiplexer on the server (@cpt-tmux).

:::

::: {.callout-note collapse="true" title="Optional: jump hosts"}

`ProxyJump bastion` in a `Host` block (or `ssh -J bastion host`) reaches a machine that is visible only from `bastion`, with all the settings of this note applying to each hop.

:::
