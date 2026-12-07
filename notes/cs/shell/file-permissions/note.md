---
title: "File Permissions and the Root User"
sources: [missing20-1]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 1 (`ls -l`, permissions on files and directories, the root user and `sudo`), with the 2026 Lecture 1 exercises on `chmod +x`; in our own wording, examples our own and checked in Bash. -->

Files are also a way for programs to communicate, and whether a program may read, change or run a file depends on who runs it. `ls -l` shows this information at the start of every line.

::: {#def-permission-bits .definition name="Owner, group and permission bits"}

Every file has an *owner* (a user), a *group*, and nine *permission bits*: read (`r`), write (`w`) and execute (`x`) for each of three classes, the owner (`u`), members of the group (`g`) and all others (`o`). A process is checked against exactly one class: the owner's bits if it runs as the owner, else the group's if it runs in the group, else the others'.

`ls -l` prints a ten-character mode: the *type* (`-` regular file, `d` directory, `l` symbolic link), then `rwx` for the owner, the group and others, with `-` for a missing permission.

:::

::: {#fig-file-permissions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=1cm]
\foreach \c [count=\i from 0] in {d,r,w,x,r,-,x,r,-,x} {
  \draw[cell frame] (\i,0) rectangle (\i+1,0.8);
  \node at (\i+0.5,0.4) {\texttt{\c}};
}
\draw[hl cell] (0,0) rectangle (1,0.8); \node at (0.5,0.4) {\texttt{d}};
\draw[decorate, decoration={brace, amplitude=4pt, mirror}] (0,-0.1) -- (1,-0.1) node[midway, below=4pt, tick] {type};
\draw[decorate, decoration={brace, amplitude=4pt, mirror}] (1,-0.1) -- (4,-0.1) node[midway, below=4pt, tick] {owner \texttt{u}};
\draw[decorate, decoration={brace, amplitude=4pt, mirror}] (4,-0.1) -- (7,-0.1) node[midway, below=4pt, tick] {group \texttt{g}};
\draw[decorate, decoration={brace, amplitude=4pt, mirror}] (7,-0.1) -- (10,-0.1) node[midway, below=4pt, tick] {others \texttt{o}};
\node[tick, anchor=west] at (10.4,0.4) {\texttt{1 missing users 4096 Jun 15 missing}};
\node[tick] at (2.5,-1.0) {$7 = 4+2+1$};
\node[tick] at (5.5,-1.0) {$5 = 4+1$};
\node[tick] at (8.5,-1.0) {$5 = 4+1$};
\end{tikzpicture}
\end{center}
```

The mode `drwxr-xr-x` of a directory: the owner may list, change and enter it; group and others may list and enter it. In octal it is $755$

:::

For a regular file the bits mean what they say: read its contents, change them, run it as a program. For a *directory*:

- `r` allows listing its entries (`ls`);
- `w` allows creating, deleting and renaming entries in it, so deleting a file needs write permission on the directory, not on the file;
- `x` ("search") allows entering it with `cd` and reaching files inside it by name, which every directory on a path needs.

::: {#def-chmod .definition name="chmod"}

`chmod mode file` changes the permission bits. A *symbolic* mode is a class (`u`, `g`, `o`, or `a` for all), an operator (`+` add, `-` remove, `=` set exactly) and permissions, several separated by commas: `chmod u+x,g-r f`. An *octal* mode gives each class as one digit, the sum of $4$ (`r`), $2$ (`w`) and $1$ (`x`):

$$
\texttt{rwxr-x---} = (4+2+1)(4+0+1)(0+0+0) = 750.
$$

:::

::: {#exm-chmod .example name="Making a script executable"}

A new file usually has mode `-rw-r--r--` ($644$). `./check.sh` then fails with "Permission denied", since no one has `x`. After `chmod +x check.sh` the mode is `-rwxr-xr-x` ($755$) and the kernel runs the file using its shebang line (@def-shell-script). `chmod 750 check.sh` gives `-rwxr-x---`.

:::

::: {#def-root-user .definition name="The root user and sudo"}

The *root* user (user id $0$) passes (almost) every permission check: it may read, change and delete any file. `sudo cmd` runs `cmd` as root after checking that the user is allowed to and asking for the user's password; `whoami` and `id -u` show who a command runs as. `chown user:group file` changes the owner and group of a file, which only root may do.

:::

Day-to-day work is done as an ordinary user so that a mistake cannot damage the whole system; `sudo` is for the single command that needs more. Remember that it applies to that command only, not to the redirections the shell performs around it (@def-redirection).
