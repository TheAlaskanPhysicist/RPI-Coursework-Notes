**Author:** Stanley Goodwin
**Date:** December 12th, 2026

---
## Problem 4.2 | Question 1
> Consider the following Lagrangian, involving two real scalar fields $\Phi$ and $\phi$ :$$\mathcal{L}=\frac{1}{2}(\partial_\mu\Phi)^2-\frac{1}{2}M^2\Phi^2+\frac{1}{2}(\partial_\mu\phi)^2-\frac{1}{2}m^2\phi^2-\mu\Phi\phi\phi$$The last term is an interaction that allows a $\Phi$ particle to decay into two $\phi$'s, provided that $M>2m$. Assuming that this condition is met, calculate the lifetime of the $\Phi$ to lowest order in $\mu$.

---
## Problem 4.4 | Question 2
> The cross section for scattering of an electron by the Coulomb field of a nucleus can be computed, to lowest order, without quantizing the electromagnetic field. Instead, treat the field as a given, classical potential $A_\mu(x)$. The interaction Hamiltonian is$$H_I=\int d^3x\ e\ \bar\psi\gamma^\mu\psi\ A_\mu$$where $\psi(x)$ is the usual quantized Dirac field.

---
### Question 2.A
> Show that the $T$-matrix element for electron scattering off a localized classical potential is, to lowest order,$$\bra{p'}iT\ket{p}=-ie\bar{u}(p')\gamma^\mu u(p)\cdot\tilde{A}_\mu(p'-p),$$where $\tilde{A}_\mu(q)$ is the four-dimensional Fourier transform of $A_\mu(x)$.


<div style="page-break-before: always;"></div>*PDF next page*

### Question 2.B
> If $A_\mu(x)$ is time independent, its Fourier transform contains a delta function of energy. It is then natural to define$$\bra{p'}iT\ket{p}\equiv i\mathcal{M}\cdot(2\pi)\delta(E_f-E_i),$$where $E_i$ and $E_f$ are the initial and final energies of the particle, and to adopt a new Feynman rule for computing $\mathcal{M}$: INSERT DIAGRAM HERE where $\tilde{A}_\mu(\vec{q})$ is the three-dimensional Fourier transform of $A_\mu(x)$. Given this definition of $\mathcal{M}$, show that the cross section for scattering off a time-independent, localized potential is$$d\sigma=\frac{1}{v_i}\dfrac{1}{2E_i}\dfrac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\left|\mathcal{M}(p_i\to p_f)\right|^2(2\pi)\delta(E_f-E_i),$$where $v_i$ is the particle's initial velocity. This formula is a natural modification of $(4.79)$. Integrate over $|p_f|$ to find a simple expression for $d\sigma/d\Omega$.

---
### Question 2.C
> Specialize to the case of electron scattering from a Coulomb potential $(A^0=Ze/4\pi r$. Working in the nonrelativistic limit, derive the Rutherford formula,$$\frac{d\sigma}{d\Omega}=\dfrac{\alpha^2Z^2}{4m^2v^4\sin^4(\theta/2)}$$(With a few calculational tricks from Section 5.1, you will have no difficulty evaluating the general cross section in the relativistic case; see Problem 5.1.)

<div style="page-break-before: always;"></div>*PDF next page*

## Question 3
> For the linear sigma model of nucleon-pion interactions, we can write the Lagrangian as$$\mathcal{L}=i\bar{N}\gamma^\mu\partial_\mu N-m_N\bar{N}N+\frac{1}{2}\partial_\mu\pi^a\partial^\mu\pi^a-\frac{1}{2}m_\pi^2\pi^a\pi^a-g_5\pi^a\bar{N}\gamma_5\tau^aN$$where $a=1,2,3$ with $\tau^a$ isospin Pauli matrices and $N=\begin{bmatrix}p\\n\end{bmatrix}$ is an isospinor comprised of the proton and neutron, each of which is a Dirac fermion. We take the isospin limit where $m_p=m_n=m_N$ and $m_a=m_\pi$ for $a=1,2,3$. Also note that$$\begin{align}\pi^0&=\pi^3&\pi^\pm&=\dfrac{1}{\sqrt{2}}\left(\pi^1\pm i\pi^2\right)\end{align}$$From this, compute$$p+\pi^-\to n+\pi^0$$at leading order as a function of the CM energy $E_\text{cm}$ and scattering angle $\theta$.

Suppose we have the process
$$\begin{align}
p(p_1)+\pi^-(k_1)\to n(p_2)+\pi^0(k_2)
\end{align}$$
using $p_i$ and $k_i$ to avoid ambiguity. There's two different diagrams, being the two channels, which I think is $s$ and $u$ that have parameters
$$\begin{align}
s&=\left(p_1+k_1\right)^2 &&& u=(p_1-k_2)^2
\end{align}$$
The interaction Lagrangian is the last term of the total Lagrangian, being
$$\begin{align}
\mathcal{L}_\text{int}&=-g_5\pi^a\bar{N}\gamma_5\tau^aN
\end{align}$$
The dot product of $\pi^a$ and $\tau^a$ is
$$\begin{align}
\pi^a\tau^a&=\begin{bmatrix}
\pi^3&\pi^1-i\pi^2\\\pi^1+i\pi^2&-\pi^3
\end{bmatrix}=
\begin{bmatrix}\pi^0&\sqrt{2}\pi^-\\\sqrt{2}\pi^+&-\pi^0\end{bmatrix}
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

Therefore the interaction Lagrangian, also substituting the nucleon isospinor, is
$$\begin{align}
\mathcal{L}_\text{int}&=-g_5\pi^a\bar{N}\gamma_5\tau^aN\\
&=-g_5\begin{bmatrix}\bar{p}&\bar{n}\end{bmatrix}\gamma_5\begin{bmatrix}\pi^0&\sqrt{2}\pi^-\\\sqrt{2}\pi^+&-\pi^0\end{bmatrix}\begin{bmatrix}p\\n\end{bmatrix}\\
&=-g_5\begin{bmatrix}\bar{p}&\bar{n}\end{bmatrix}\gamma_5\begin{bmatrix}\pi^0p+\sqrt{2}\pi^-n\\\sqrt{2}\pi^+p-\pi^0n\end{bmatrix}\\
\mathcal{L}_\text{int}&=-g_5\left(\pi^0\bar{p}\gamma_5p+\sqrt{2}\pi^-\bar{p}\gamma_5n+\sqrt{2}\pi^+\bar{n}\gamma_5p-\pi^0\bar{n}\gamma_5n\right)\\
\end{align}$$
For this interaction, we need the vertices (component times $i$) for the pions
$$\begin{align}
&&\mathcal L_{\pi^-pn}&=-\sqrt2g_5\pi^-\bar p\gamma_5n &&&
\mathcal L_{\pi^0nn}&=+g_5\pi^0\bar n\gamma_5n\\
\implies&&
v_{\pi^-pn}&=-i\sqrt2g_5\gamma_5 &&&
v_{\pi^0nn}&=+ig_5\gamma_5
\end{align}$$
We also need the nucleon propagator, using the equal nucleon mass
$$\begin{align}
S_F(q)&=\frac{i\left(\not\!q+m_N\right)}{q^2-m_N^2+i\epsilon}
\end{align}$$
The s-channel amplitude then is
$$\begin{align}
i\mathcal{M}_s&=\bar{n}(p_2)(ig_5\gamma_5)\cdot\frac{i\left(\ (\not\!p_1+\not\!k_1)+m_N\right)}{(p_1+k_1)^2-m_N^2+i\epsilon}\cdot\left(-i\sqrt2g_5\gamma_5\right)p(p_1)\\
&=i\sqrt2g_5^2\bar{n}(p_2)\gamma_5\frac{\left(\ (\not\!p_1+\not\!k_1)+m_N\right)}{(p_1+k_1)^2-m_N^2+i\epsilon}\gamma_5p(p_1)\\
\Aboxed{\mathcal{M}_s&=\sqrt2g_5^2\cdot\bar{n}(p_2)\gamma_5\frac{\left(\ (\not\!p_1+\not\!k_1)+m_N\right)}{(p_1+k_1)^2-m_N^2+i\epsilon}\gamma_5p(p_1)}
\end{align}$$
There might be a way to simplify the $\gamma_5$, but I don't know off the top of my head. The solution I found online was
$$\begin{align}
\Aboxed{\mathcal{M}_s&=-\sqrt2g_5^2\cdot\bar{n}(p_2)\frac{(\not\!p_1+\not\!k_1)-m_N}{(p_1+k_1)^2-m_N^2+i\epsilon}p(p_1)}
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

I know that $(\gamma^5)=1$ but I guess $\gamma^5\!\not\!q\gamma^5=-\!\not\!q$ as well. The u-channel solution is similar, but just using $q=p_1-k_2$ instead, and so
$$\begin{align}
\Aboxed{\mathcal{M}_u&=-\sqrt2g_5^2\cdot\bar{n}(p_2)\frac{(\not\!p_1-\not\!k_2)-m_N}{(p_1-k_2)^2-m_N^2+i\epsilon}p(p_1)}
\end{align}$$
Thus the total transition amplitude is their sum, and so
$$\begin{align}
\Aboxed{\mathcal{M}&=-\sqrt2g_5^2\cdot\bar{n}(p_2)\left(\frac{(\not\!p_1+\not\!k_1)-m_N}{(p_1+k_1)^2-m_N^2}+\frac{(\not\!p_1-\not\!k_2)-m_N}{(p_1-k_2)^2-m_N^2}\right)p(p_1)}
\end{align}$$
The Dirac equation I think can also be used to simplify this? Using
$$\begin{align}
\left(\not\!p_1-m_N\right)u(p_1)&=0 &\text{and}&&
\bar{n}(p_2)\left(\not\!p_2-m_N\right)&=0 
\end{align}$$
The conservation of momentum also imposes
$$\begin{align}
p_1+k_1&=p_2+k_2 &\implies&& p_1-k_2&=p_2-k_1
\end{align}$$
Substituting back into the transition amplitude, then
$$\begin{align}
\Aboxed{\mathcal{M}&=\sqrt2g_5^2\cdot\bar{n}(p_2)\left(\frac{1}{(p_2-k_1)^2-m_N^2}-\frac{1}{(p_1+k_1)^2-m_N^2}\right)\not\!k_1\ p(p_1)}
\end{align}$$
The differential cross section in the isospin limit is
$$\begin{align}
\frac{d\sigma}{d\Omega}&=\frac{1}{64\pi^2(p_1+k_1)^2}\overline{\left|\mathcal{M}\right|^2}
\end{align}$$
The transition amplitude quantity is complicated, but I found that
$$\begin{align}
\overline{\left|\mathcal{M}\right|^2}
&=g_5^4\left|\frac{1}{(p_2-k_1)^2-m_N^2}-\frac{1}{(p_1+k_1)^2-m_N^2}\right|^2\operatorname{Tr}\left[(\!\not\!p_1+m_N)(\!\not\!p_2+m_N)\!\not\!k_1\!\not\!k_1\right]\\
&=8g_5^4\left|\frac{1}{(p_2-k_1)^2-m_N^2}-\frac{1}{(p_1+k_1)^2-m_N^2}\right|^2\left[2(p_1\cdot k_1)(p_2\cdot k_1)-m_N^2m_\pi^2\right]\\
\end{align}$$
All together, if we use $q=p_2-k_1=p_1+k_1$, and assuming that the incoming pion is traveling in the z-axis, then we have the momenta
$$\begin{align}
p_1&=\begin{bmatrix}
E_N\\0\\0\\-P
\end{bmatrix} &
k_1&=\begin{bmatrix}
E_\pi\\0\\0\\P
\end{bmatrix} &
p_2&=\begin{bmatrix}
E_N\\-P\sin\theta\\0\\-P\cos\theta
\end{bmatrix} &
k_2&=\begin{bmatrix}
E_\pi\\P\sin\theta\\0\\P\cos\theta
\end{bmatrix}
\end{align}$$
Where $E_N$ and $E_\pi$ are the energies of the particles and $P$ is the 3-momentum. The quantities then become
$$\begin{align}
(p_1+k_1)^2&=E_\text{cm}^2\\
(p_1-k_2)^2&=m_N^2+m_\pi^2-2E_NE_\pi+2P^2\cos\theta\\
p_1\cdot k_1&=E_NE_\pi+P^2\\
p_2\cdot k_1&=E_NE_\pi-P^2\cos\theta
\end{align}$$
Substituting all of these relationships back in, we find that
$$\begin{align}
\frac{d\sigma}{d\Omega}&=\frac{g_5^4}{8\pi^2E_\text{cm}^2}\left|\frac{1}{m_\pi^2-2E_NE_\pi+2P^2\cos\theta}-\frac{1}{E_\text{cm}^2-m_N^2}\right|^2\\&\times\left[2(E_NE_\pi+P^2)(E_NE_\pi-P^2\cos\theta)-m_N^2m_\pi^2\right]
\end{align}$$
As for the functions for $E_N, E_\pi, P$, they are expressed in terms of the rest of the system and the masses/energies, but I haven't calculated them. Once you do, the function is written entirely in terms of $E_\text{cm}$, the masses, and the angle $\theta$.

<div style="page-break-before: always;"></div>*PDF next page*

## Question 4
> Write an expression for the amplitude of Compton scattering $\gamma+e^-\to\gamma+e^-$ in the CM frame at leading order.

The QED Lagrangian is
$$\begin{align}
&&\mathcal{L}&=\bar\Psi\left(i\!\not D-m_e\right)\Psi-\dfrac{1}{4}F_{\mu\nu}F^{\mu\nu}\\
\implies&&\mathcal{L}_\text{int}&=-e\bar\Psi\gamma^\mu A_\mu\Psi
\end{align}$$
The vertex and propagators are
$$\begin{align}
v&=-ie\gamma^\mu &&& S_F&=\frac{i(\not\!q+m_e)} {q^2-m_e^2+i\epsilon}
\end{align}$$
The s-channel transition amplitude is
$$\begin{align}
i\mathcal{M}_s&=\bar\Psi_\text{out}(p_2)(-ie\gamma^\nu\epsilon_{2\nu}^*)\cdot\frac{i\left(\ (\not\!p_1+\not\!k_1)+m_e\right)}{(p_1+k_1)^2-m_e^2+i\epsilon}\cdot\left(-ie\gamma^\mu\epsilon_{1\mu}\right)\Psi_\text{in}(p_1)\\
&=-ie^2\bar\Psi_\text{out}(p_2)\gamma^\nu\frac{\not\!p_1+\not\!k_1+m_e}{(p_1+k_1)^2-m_e^2}\gamma^\mu\Psi_\text{in}(p_1)\epsilon_{1\mu}\epsilon_{2\nu}^*\\
\Aboxed{\mathcal{M}_s&=-e^2\bar\Psi_\text{out}(p_2)\gamma^\nu\frac{\not\!p_1+\not\!k_1+m_e}{(p_1+k_1)^2-m_e^2}\gamma^\mu\Psi_\text{in}(p_1)\epsilon_{1\mu}\epsilon_{2\nu}^*}
\end{align}$$
Where we need to include the polarization of the photons as well. The u-channel is pretty much identical, substituting $k_1\to-k_2$, and so
$$\begin{align}
\Aboxed{\mathcal{M}_u&=-e^2\bar\Psi_\text{out}(p_2)\gamma^\nu\frac{\not\!p_1-\not\!k_2+m_e}{(p_1-k_2)^2-m_e^2}\gamma^\mu\Psi_\text{in}(p_1)\epsilon_{1\mu}\epsilon_{2\nu}^*}
\end{align}$$
The total transition amplitude is then just
$$\begin{align}
\Aboxed{\mathcal{M}&=-e^2\bar\Psi_\text{out}(p_2)\gamma^\nu\left(\frac{\not\!p_1+\not\!k_1+m_e}{(p_1+k_1)^2-m_e^2}+\frac{\not\!p_1-\not\!k_2+m_e}{(p_1-k_2)^2-m_e^2}\right)\gamma^\mu\Psi_\text{in}(p_1)\epsilon_{1\mu}\epsilon_{2\nu}^*}
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

In the center of mass frame, we let
$$\begin{align}
p_1&=\begin{bmatrix}
\sqrt{\omega^2+m_e^2}\\0\\0\\-\omega
\end{bmatrix} &
k_1&=\begin{bmatrix}
\omega\\0\\0\\\omega
\end{bmatrix} &
p_2&=\begin{bmatrix}
\sqrt{\omega^2+m_e^2}\\-\omega\sin\theta\\0\\-\omega\cos\theta
\end{bmatrix} &
k_2&=\begin{bmatrix}
\omega\\\omega\sin\theta\\0\\\omega\cos\theta
\end{bmatrix}
\end{align}$$
with the center of mass energy $E_\text{cm}=\sqrt{\omega^2+m_e^2}+\omega$. Therefore, we have quantities
$$\begin{align}
(p_1+k_1)^2&=E_\text{cm}^2\\
(p_1-k_2)^2&=m_e^2-2\omega\sqrt{\omega^2+m_e^2}+2\omega^2\cos\theta\\
\epsilon_1\cdot k_1&=0\\
\epsilon_2^*\cdot k_1&=0
\end{align}$$
Therefore, the transition amplitude can then be written as
$$\begin{align}
\Aboxed{\mathcal{M}&=-e^2\bar\Psi_\text{out}(p_2)\!\not\!\epsilon_{2}^*\left(\frac{\not\!p_1+\not\!k_1+m_e}{E_\text{cm}^2-m_e^2}-\frac{\not\!p_1-\not\!k_2+m_e}{2\omega\sqrt{\omega^2+m_e^2}-2\omega^2\cos\theta}\right)\!\not\!\epsilon_{1}\Psi_\text{in}(p_1)}
\end{align}$$

---
## Question 5
> Derive the Feynman rules for the nonlinear sigma model that we studied in the previous homeworks. Only include the leading order vertices and work in momentum space. To do this, we define the Lagrangian with a coupling constant:$$\mathcal{L}=\frac{1}{2g}\partial_\mu\phi\cdot\partial^\mu\phi.$$Then after we have solved the constraint $\phi\cdot\phi=1$ by re-expressing in terms of the $N-1$ pion fields, we scale out a power of $g$,$$\pi\to\sqrt{g}\ \pi.$$You will then see that the kinetic term of the pion field is canonical and interactions, which contain derivatives of the pion fields, but are not quadratic, come with powers of the coupling constant $g$.

<div style="page-break-before: always;"></div>*PDF next page*

From previous, we already know that the Lagrangian density for this system is
$$\begin{align}
\mathcal{L}&=\frac{1}{2g}\left(\partial_\mu\pi\cdot\partial^\mu\pi+\dfrac{(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)}{1-\pi\cdot\pi}\right)
\end{align}$$
Under the rescaling, we get
$$\begin{align}
\mathcal{L}'&=\frac{1}{2g}\left(g\ \partial_\mu\pi\cdot\partial^\mu\pi+g^2\dfrac{(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)}{1-g\pi\cdot\pi}\right)
\end{align}$$
We can use the geometric series for the factor in the denominator to find that
$$\begin{align}
\mathcal{L}'&=\frac{1}{2}\partial_\mu\pi\cdot\partial^\mu\pi+\frac{g}{2}\dfrac{(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)}{1-g\pi\cdot\pi}\\
&=\frac{1}{2}\partial_\mu\pi\cdot\partial^\mu\pi+\frac{g}{2}(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)\sum_{n=0}^\infty g^n(\pi\cdot\pi)^n\\
&=\frac{1}{2}\partial_\mu\pi\cdot\partial^\mu\pi+\frac{g}{2}(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)+\mathcal{O}(g^2)\\
\Aboxed{\mathcal{L}'&\simeq\frac{1}{2}\partial_\mu\pi\cdot\partial^\mu\pi+\frac{g}{2}(\pi\cdot\partial_\mu\pi)(\pi\cdot\partial^\mu\pi)}
\end{align}$$
For the free part of the Lagrangian,
$$\begin{align}
\mathcal{L}'_\text{free}&=\frac{1}{2}\partial_\mu\pi^a\cdot\partial^\mu\pi^a
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

We use the Fourier transform to write the action as
$$\begin{align}
S_\text{free}&=\int d^4x\\
&=\frac{1}{2}\int d^4x\ \partial_\mu\left(\int\dfrac{d^4p}{(2\pi)^4}e^{-ip\cdot x}\pi^a(p)\right)\cdot\partial^\mu\left(\int\dfrac{d^4q}{(2\pi)^4}e^{-iq\cdot x}\pi^a(q)\right)\\
&=\frac{1}{2}\int d^4x\left(-i\int\dfrac{d^4p}{(2\pi)^4}p_\mu e^{-ip\cdot x}\pi^a(p)\right)\cdot\left(-i\int\dfrac{d^4q}{(2\pi)^4}q^\mu\pi^a(q)\right)\\
&=-\frac{1}{2}\iint\dfrac{d^4p}{(2\pi)^4}\dfrac{d^4q}{(2\pi)^4}p_\mu q^\mu \pi^a(p)\pi^a(q)\int d^4x\ e^{-i(p+q)\cdot x}\\
&=-\frac{1}{2}\iint\dfrac{d^4p}{(2\pi)^4}d^4q\ p_\mu q^\mu\pi^a(p)\pi^a(q)\ \delta(p+q)\\
S_\text{free}&=\frac{1}{2}\int\dfrac{d^4p}{(2\pi)^4}\pi^a(p)\ (-p^2)\ \pi^a(-p)
\end{align}$$
From here, we have the quadratic operator between the field terms and these relate directly to the propagator, where
$$\begin{align}
K^{ab}&=-p^2\delta^{ab}&\implies&&
D^{ab}(p)&=i\left(K^{-1}\right)^{ab}=-i\dfrac{\delta^{ab}}{p^2}
\end{align}$$
To account for the singularity in the denominator, the propagator is then just
$$\begin{align}
\Aboxed{D^{ab}(p)=\frac{i\delta^{ab}}{p^2+i\epsilon}}
\end{align}$$
For the interaction Lagrangian,
$$\begin{align}
\mathcal{L}'_\text{int}&=\frac{g}{2}(\pi^a\cdot\partial_\mu\pi^a)(\pi^b\cdot\partial^\mu\pi^b)
\end{align}$$
We can find the action once again similar to above as
$$\begin{align}
S_\text{int}&=\frac{g}{2}\int\prod_{n=1}^4\dfrac{d^4p_n}{(2\pi)^4}(-ip_3)_\mu(-ip_4)^\mu\pi^a(p_1)\pi^b(p_2)\pi^a(p_3)\pi^b(p_4)\int d^4x\ e^{-i(p_1+p_2+p_3+p_4)\cdot x}\\
&=-\frac{g}{2}\int\prod_{n=1}^4\dfrac{d^4p_n}{(2\pi)^4}(p_3\cdot p_4)\pi^a(p_1)\pi^b(p_2)\pi^a(p_3)\pi^b(p_4)\ \delta\left(p_1+p_2+p_3+p_4\right)\\
\end{align}$$
To simplify further, there are 3 ways to pair the indices (combinations), specifically
$$\begin{align}
\delta^{ab}\delta^{cd} &&\leftrightarrow&& p_1\cdot p_2+p_3\cdot p_4\\
\delta^{ac}\delta^{bd} &&\leftrightarrow&& p_1\cdot p_3+p_2\cdot p_4\\
\delta^{ad}\delta^{bc} &&\leftrightarrow&& p_1\cdot p_4+p_2\cdot p_3
\end{align}$$
There are 4 ways each to have each, so we get an extra factor of 4. For the vertex, we then have it written as
$$\begin{align}
\Aboxed{v^{abcd}&=-2g\left[
\delta^{ab}\delta^{cd}(p_1\cdot p_2+p_3\cdot p_4)+
\delta^{ac}\delta^{bd}(p_1\cdot p_3+p_2\cdot p_4)+
\delta^{ad}\delta^{bc}(p_1\cdot p_4+p_2\cdot p_3)
\right]}
\end{align}$$
