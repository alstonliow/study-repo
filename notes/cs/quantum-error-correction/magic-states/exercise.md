::: {.problem #prob-dewolfqc-20-q6 origin="external" source="dewolfqc-20-q6"}
Suppose we have a qubit $|\phi\rangle=\alpha|0\rangle+\beta|1\rangle$ to which we would like to apply a
 $T$-gate, but for some reason we cannot.
However, we have a second qubit available in state $|T\rangle=\frac{1}{\sqrt{2}}(|0\rangle+e^{i\pi/4}|1\rangle)$, and we can apply a CNOT-gate and an
$S$-gate.

(a) What state do we get if we apply a CNOT to the first and second qubit (with, as usual, the first qubit as the control)?

(b) Suppose we then measure the second qubit in the computational basis. What are the probabilities of outcomes 0 and 1, respectively?

(c) Suppose the measurement of part (b) gives outcome 0. Show how we can get $T|\phi\rangle$ in the first qubit.

(d) Suppose the measurement of part (b) gives outcome 1. Show how we can get $T|\phi\rangle$ in the first qubit, up to an (irrelevant) global phase.

*Comment: This method still works in the same way if the qubit to which we want to apply the $T$-gate is entangled with other qubits. This way of implementing the $T$-gate is very helpful in fault-tolerant computing (@sec-cs-quantum-error-correction-fault-tolerant-computation), where often CNOT and $S$ are easy to do on encoded states but $T$ is not. This exercise shows that we can prepare (encodings of) the ``magic state'' $|T\rangle=\frac{1}{\sqrt{2}}(|0\rangle+e^{i\pi/4}|1\rangle)$ beforehand, and use those to indirectly implement a $T$-gate using only CNOT and $S$-gates.*
:::
