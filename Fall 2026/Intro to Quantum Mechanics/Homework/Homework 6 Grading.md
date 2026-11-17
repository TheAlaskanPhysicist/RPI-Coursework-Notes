## 5.1.A
Probability $\mathcal{P}$ at $t>0$ that $E>2\hbar\omega\implies n\ge2$ is
$$\begin{align}
\mathcal{P}&=\sum_{n=2}^\infty |c_n|^2
\end{align}$$
If $\mathcal{P}=0$, then only $c_0$ and $c_1$ are nonzero, so the statevector (optional) is
$$\begin{align}
\ket{\psi(t)}&=c_0e^{-i\omega t/2}\ket{\psi_0}+c_1e^{-i3\omega t/2}\ket{\psi_1}
\end{align}$$
## 5.1.B
Write the normalization condition $|c_0|^2+|c_1|^2=1$ and the mean energy is
$$\begin{align}
\left\langle H\right\rangle&=\left|c_0\right|^2\frac{\hbar\omega}{2}+\left|c_1\right|^2\frac{3\hbar\omega}{2}=\left(\left|c_0\right|^2+3\left|c_1\right|^2\right)\frac{\hbar\omega}{2}
\end{align}$$
When we impose $\left\langle H\right\rangle=\hbar\omega$, then $|c_0|^2=|c_1|^2=\frac{1}{2}$.
## 5.1.C
For $\left\langle H\right\rangle=\hbar\omega$ and $\left\langle X\right\rangle=\dfrac{1}{2}\sqrt{\dfrac{\hbar}{m\omega}}$, we calculate
$$\begin{align}
\left\langle X\right\rangle&=\sqrt{\dfrac{\hbar}{2m\omega}}\cos\theta_1\\
\theta_1&=\pm\dfrac{\pi}{4}+2\pi k, \ \ \ k\in \mathbb{Z}
\end{align}$$
## 5.1.D
We calculate the angle with respect to time is $\theta_1(t)=\theta_1-\omega t$, and (optional $\psi$)
$$\begin{align}
\psi(t)&=\dfrac{1}{\sqrt{2}}e^{-i\omega t/2}\left(\ket{\psi_0}+e^{i(\theta_1-\omega t)}\ket{\psi_1}\right)\\
\left\langle X\right\rangle(t)&=\sqrt{\dfrac{\hbar}{2m\omega}}\cos\left(\theta_1-\omega t\right)
\end{align}$$

---
## 5.3.A
Show that $H=H_1+H_2$ explicitly. Also calculate
$$\begin{align}
E_{n_1,n_2}&=\left(n_1+n_2+1\right)\hbar\omega
\end{align}$$
The degree of degeneracy
$$\begin{align}
g(N=n_1+n_2)=N+1
\end{align}$$
And the corresponding wavefunctions
![[attachments/Pasted image 20261108180250.png]]

## 5.3.B
1. $H$ does not form a C.S.C.O since $N=n_1+n_2$ has degeneracy $N+1$.
2. $\left\{H_1,H_2\right\}$ does form a C.S.C.O because $(n_1,n_2)$ uniquely define a state.
The 2nd one has orthonormalization
![[attachments/Pasted image 20261108220014.png]]
And closure
![[attachments/Pasted image 20261108220025.png]]

## 5.3.C
The total energy can yield
$$\begin{align}
E_{0,0}&=\hbar\omega &&& \left|\left<\Phi_{0,0}\middle|\psi(0)\right>\right|^2&=\dfrac{1}{4}\\
E_{1,0}=E_{0,1}&=2\hbar\omega &&& \left|\left<\Phi_{0,1}\middle|\psi(0)\right>\right|^2+\left|\left<\Phi_{1,0}\middle|\psi(0)\right>\right|^2&=\dfrac{1}{2}\\
E_{1,1}&=3\hbar\omega &&& \left|\left<\Phi_{1,1}\middle|\psi(0)\right>\right|^2&=\dfrac{1}{4}\\
\end{align}$$
The energy of particle 1 can yield
$$\begin{align}
E_{0}&=\frac{\hbar\omega}{2} &&& \left|\left<\phi_{0}\middle|\psi_1(0)\right>\right|^2&=\dfrac{1}{2}\\
E_{1}&=\frac{3\hbar\omega}{2} &&& 
\left|\left<\phi_{1}\middle|\psi_1(0)\right>\right|^2&=\dfrac{1}{2}
\end{align}$$
And the probability density in space is
![[attachments/Pasted image 20261108220545.png]]
I'm giving full points to anyone who tried this section is just actual cancer.