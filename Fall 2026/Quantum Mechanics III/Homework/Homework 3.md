**Author:** Stanley Goodwin
**Date:** December 5th, 2026

---
## Problem 3.4 | Question 1
> Recall from Eq. (3.40), $$\begin{align}i\left(\partial_0-\vec\sigma\cdot\vec\nabla\right)\psi_L&=0 &\text{and}&& i\left(\partial_0+\vec\sigma\cdot\vec\nabla\right)\psi_R&=0,\end{align}$$that one can write a relativistic equation for a massless 2-component fermion field that transforms as the upper two components of a Dirac spinor ($\psi_L$). Call such a 2-component field $\chi_a(x),a=1,2$.

### Question 1.A
> Show that it is possible to write an equation for $\chi(x)$ as a massive field in the following way:$$i\bar\sigma\cdot\partial\chi-im\sigma^2\chi^*=0.$$That is, show, first, that this equation is relativistically invariant and, second, that it implies the Klein-Gordon equation, $\left(\partial^2+m^2\right)\chi=0$. This form of the fermion mass is called a Majorana mass term.

Under a Lorentz Transform, the left-handed spinor transforms as
$$\begin{align}
\chi(x)\to\chi'(x')&=S_L\chi(x) &\text{and}&& \chi^*(x)\to\chi'^*(x')&=S_L^*\chi^*(x)
\end{align}$$
The derivative transforms with the vector form of the Lorentz transformation
$$\begin{align}
\partial_\mu\to\partial_\mu'&=\Lambda_\mu^\nu\partial_\nu
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

Substituting into the equation given,
$$\begin{align}
i\bar\sigma^\mu\partial_\mu'\chi'-im\sigma^2\chi'^*&=i\bar\sigma^\mu\Lambda_\mu^\nu\partial_\nu S_L\chi-im\sigma^2S_L^*\chi^*\\
&=i\bar\sigma^\mu\Lambda_\mu^\nu S_L\partial_\nu\chi-im\sigma^2S_L^*\chi^*\\
&=iS_R\bar\sigma^\nu\partial_\nu\chi-imS_R\sigma^2\chi^*\\
&=S_R\left(i\bar\sigma^\nu\partial_\nu\chi-im\sigma^2\chi^*\right)\\
\Aboxed{i\bar\sigma^\mu\partial_\mu'\chi'-im\sigma^2\chi'^*&=0}
\end{align}$$
To show that this implies the Klein-Gordon equation, we take the equation of motion and want to find its complex conjugate.
$$\begin{align}
\bar\sigma^\mu\partial_\mu\chi&=m\sigma^2\chi^*\\
(\bar\sigma^\mu)^*\partial_\mu\chi^*&=m(\sigma^2)^*\chi\\
\sigma^2(\bar\sigma^\mu)^*\partial_\mu\chi^*&=m\sigma^2(\sigma^2)^*\chi\\
\sigma^2(\bar\sigma^\mu)^*\sigma^2\partial_\mu(\sigma^2\chi^*)&=-m(\sigma^2)^2\chi\\
\sigma^\mu\partial_\mu(\sigma^2\chi^*)&=-m\chi
\end{align}$$
From the original equation, we can apply $\sigma^\nu\partial_\nu$ to both sides,
$$\begin{align}
\sigma^\nu\partial_\nu\bar\sigma^\mu\partial_\mu\chi&=m\sigma^\nu\partial_\nu(\sigma^2\chi^*)\\
\sigma^\nu\bar\sigma^\mu\partial_\nu\partial_\mu\chi&=-m^2\chi\\
\left(\sigma^\mu\bar\sigma^\mu\partial_\mu\partial_\mu+\sum_{\mu\ne\nu}\sigma^\nu\bar\sigma^\mu\partial_\nu\partial_\mu\right)\chi&=-m^2\chi\\
\left(\sigma^\mu\bar\sigma^\mu\partial_\mu\partial_\mu+\sum_{\mu>\nu}(\sigma^\nu\bar\sigma^\mu+\sigma^\mu\bar\sigma^\nu)\partial_\mu\partial_\nu\right)\chi&=-m^2\chi\\
g^{\mu\nu}\partial_\mu\partial_\nu\chi&=-m^2\chi\\
\Aboxed{\left(\partial_\mu\partial^\mu\chi+m^2\right)&=0}
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

### Question 1.B
> Does the Majorana equation follow from a Lagrangian? The mass term would seem to be the variation of $(\sigma^2)_{ab}\chi_a^*\chi_b^*$; however, since $\sigma^2$ is antisymmetric, this expression would vanish if $\chi(x)$ were an ordinary c-number field. When we go to quantum field theory, we know that $\chi(x)$ will become an anticommuting quantum field. Therefore, it makes sense to develop its classical theory by considering $\chi(x)$ as a classical anticommuting field, that is, as a field that takes as values *Grassmann numbers* which satisfy$$\begin{align}\alpha\beta&=-\beta\alpha&\text{for any }\alpha,\beta.\end{align}$$Note that this relation implies that $\alpha^2=0$. A Grassmann field $\xi(x)$ can be expanded in a basis of functions as$$\xi(x)=\sum_n\alpha_n\phi_n(x),$$where the $\phi_n(x)$ are orthogonal c-number functions and the $\alpha_n$ are a set of independent Grassmann numbers. Define the complex conjugate of a problem of Grassmann numbers to reverse the order:$$(\alpha\beta)^*\equiv\beta^*\alpha^*=-\alpha^*\beta^*.$$This rule imitates the Hermitian conjugate of quantum fields. Show that the classical action,$$S=\int d^4x\left[\chi^\dagger i\bar\sigma\cdot\partial\chi+\frac{im}{2}\left(\chi^T\sigma^2\chi-\chi^\dagger\sigma^2\chi^*\right)\right],$$(where $\chi^\dagger=(\chi^*)^T$) is real ($S^*=S$), and that varying $S$ with respect to $\chi$ and $\chi^*$ yields the Majorana equation.

<div style="page-break-before: always;"></div>*PDF next page*

Starting with the first term of the action
$$\begin{align}
\left(\chi^\dagger i\bar\sigma\cdot\partial\chi\right)^*
&=\left(\chi_a^* i(\bar\sigma^\mu)_{ab}\partial_\mu\chi_b\right)^*\\
&=-i\left(\partial_\mu\chi_b^*\right)(\bar\sigma^\mu)_{ab}^*\chi_a\\
&=-i\left(\partial_\mu\chi_b^*\right)(\sigma^\mu)_{ba}\chi_a\\
\left(\chi^\dagger i\bar\sigma\cdot\partial\chi\right)^*&=+i\chi_a(\sigma^\mu)_{ba}\partial_\mu\chi_b^*
\end{align}$$
Integrating by parts, we get that
$$\begin{align}
\int d^4x\ i\chi_a(\sigma^\mu)_{ba}\partial_\mu\chi_b^*
&=-\int d^4x\ i(\partial_\mu\chi_a)(\sigma^\mu)_{ba}\chi_b^*\\
&=\int d^4x\ i\chi_b^*(\sigma^\mu)_{ba}(\partial_\mu\chi_a)\\
&=\int d^4x\ i\chi_a^*(\sigma^\mu)_{ab}(\partial_\mu\chi_b)\\
\Aboxed{\left(\int d^4x\ \chi^\dagger i\bar\sigma\cdot\partial\chi\right)^*
&=\int d^4x\ \chi^\dagger i\bar\sigma\cdot\partial\chi}
\end{align}$$
The first term of the action is real. For the 2nd term,
$$\begin{align}
\left[\frac{im}{2}\left(\chi^T\sigma^2\chi-\chi^\dagger\sigma^2\chi^*\right)\right]^*
&=\left(\chi^T\sigma^2\chi-\chi^\dagger\sigma^2\chi^*\right)^*\frac{-im}{2}\\
&=-\frac{im}{2}\left[(\chi^T)^*(\sigma^2)^*\chi^*-(\chi^\dagger)^*(\sigma^2)^*(\chi^*)^*\right]\\
&=-\frac{im}{2}\left[\chi^\dagger(\sigma^2)\chi^*-\chi^T\sigma^2\chi\right]\\
\Aboxed{\left[\frac{im}{2}\left(\chi^T\sigma^2\chi-\chi^\dagger\sigma^2\chi^*\right)\right]^*&=\frac{im}{2}\left[\chi^T\sigma^2\chi-\chi^\dagger(\sigma^2)\chi^*\right]}
\end{align}$$
The second term is also real, thus the action must also be real
$$\begin{align}
\Aboxed{S^*&=S}
\end{align}$$

<div style="page-break-before: always;"></div>*PDF next page*

We can then vary the action in $\chi^*$ as
$$\begin{align}
\delta_{\chi^*}S
&=\int d^4x\left[\delta\chi^*_a i(\bar\sigma^\mu)_{ab}\partial_\mu\chi_b-\frac{im}{2}\left(\delta\chi^{*}_a(\sigma^2)_{ab}\chi^*_b+\chi^{*}_a(\sigma^2)_{ab}\delta\chi^*_b\right)\right]\\
&=\int d^4x\left[\delta\chi^*_a i(\bar\sigma^\mu)_{ab}\partial_\mu\chi_b-\frac{im}{2}\left(-\delta\chi^{*}_b(\sigma^2)_{ab}\chi^*_a+\chi^{*}_a(\sigma^2)_{ab}\delta\chi^*_b\right)\right]\\
&=\int d^4x\left[\delta\chi^*_a i(\bar\sigma^\mu)_{ab}\partial_\mu\chi_b-\frac{im}{2}\left(\chi^*_a(\sigma^2)_{ab}\delta\chi^{*}_b+\chi^{*}_a(\sigma^2)_{ab}\delta\chi^*_b\right)\right]\\
&=\int d^4x\left[\delta\chi^*_a i(\bar\sigma^\mu)_{ab}\partial_\mu\chi_b-im\left(\delta\chi^{*}_a(\sigma^2)_{ab}\chi^*_b\right)\right]\\
\delta_{\chi^*}S&=\int d^4x\ \delta\chi^\dagger\!\left[i\bar\sigma^\mu\partial_\mu\chi-im\sigma^2\chi^*\right]
\end{align}$$
For the variation to leave the action unchanged, the term in brackets must be zero, thus
$$\begin{align}
\Aboxed{i\bar\sigma^\mu\partial_\mu\chi-im\sigma^2\chi^*&=0}
\end{align}$$
By similar means, we can show the variation in $\chi$ by using integration by parts on the first term and the same procedure on the second term, and thus
$$\begin{align}
\delta_{\chi}S&=\int d^4x\ \delta\chi^T\!\left[i\sigma^\mu\partial_\mu\chi^*+im\sigma^2\chi\right]
&\implies&&
\Aboxed{i\sigma^\mu\partial_\mu\chi^*+im\sigma^2\chi&=0}
\end{align}$$

---

### Question 1.C
> Let us write a 4-component Dirac field as$$\psi(x)=\begin{bmatrix}{}\psi_L\\\psi_R\end{bmatrix},$$and recall that the lower components of $\psi$ transform in a way equivalent by a unitary transformation to the complex conjugate of the representation $\psi_L$. In this way, we can rewrite the 4-component Dirac field in terms of two 2-component spinors:$$\begin{align}\psi_L(x)&=\chi_1(x), & \psi_R(x)&=i\sigma^2\chi_2^*(x).\end{align}$$Rewrite this Dirac Lagrangian in terms of $\chi_1$ and $\chi_2$ and note the form of the mass term.

<div style="page-break-before: always;"></div>*PDF next page*

### Question 1.D
> Show that the action of [[#Question 1.C|part (c)]] has a global symmetry. Compute the divergences of the currents$$\begin{align}J^\mu&=\chi^\dagger\bar\sigma^\mu\chi,&J^\mu&=\chi_1^\dagger\bar\sigma^\mu\chi_1-\chi_2^\dagger\bar\sigma^\mu\chi_2,\end{align}$$for the theories of parts [[#Question 1.B|(b)]] and [[#Question 1.C|(c)]], respectively, and relate your results to the symmetries of these theories. Construct a theory of $N$ free massive 2-component fermion fields with $O(N)$ symmetry (that is, the symmetry of rotations in an $N$-dimensional space).

---

### Question 1.E
> Quantize the Majorana theory of parts [[#Question 1.A|(a)]] and [[#Question 1.B|(b)]]. That is, promote $\chi(x)$ to a quantum field satisfying the canonical anticommutation relation $$\begin{align}\left\{\chi_a(\vec{x}),\chi_b^\dagger(\vec{y})\right\}=\delta_{ab}\delta^{(3)}\left(\vec{x}-\vec{y}\right)\end{align}$$construct a Hermitian Hamiltonian, and find a representation of the canonical commutation relations that diagonalizes the Hamiltonian in terms of a set of creation and annihilation operators. (Hint: Compare $\chi(x)$ to the top two com ponents of the quantized Dirac field.)


---
## Problem 4.3 | Question 2
> The interactions of pions at low energy can be described by a phenomenological model called the *linear sigma model*. Essentially, this model consists of $N$ real scalar fields coupled by a $\phi^4$ interaction that is symmetric under rotations of the $N$ fields. More specifically, let $\Phi^i(x),i=1,\dots,N$ be a set of $N$ fields, governed by the Hamiltonian$$H=\int d^3x\left(\frac{1}{2}(\Pi^i)^2+\frac{1}{2}(\nabla\Phi^i)^2+V(\Phi^2)\right)$$where $(\Phi^i)^2=\vec\Phi\cdot\vec\Phi$, and$$V(\Phi^2)=\frac{1}{2}m^2(\Phi^i)^2+\frac{\lambda}{4}\left((\Phi^i)^2\right)^2$$is a function symmetric under rotations of $\vec\Phi$. For (classical) field configurations of $\Phi^i(x)$ that are constant in space and time, this term gives the only contribution to $H$; hence, $V$ is the field potential energy. 
> (What does this Hamiltonian have to do with the strong interactions? There are two types of light quarks, $u$ and $d$. These quarks have identical strong interactions, but different masses. If these quarks are massless, the Hamiltonian of the strong interactions is invariant to unitary transformations of the 2-component object $(u,d)$:$$\begin{bmatrix}u\\d\end{bmatrix}\to\exp\left(i\vec\alpha\cdot\vec\sigma/2\right)\begin{bmatrix}u\\d\end{bmatrix}$$This transformation is called an isospin rotation. If, in addition, the strong interactions are described by a vector "gluon" field (as is true in QCD), the strong interaction Hamiltonian is invariant to the isospin rotations done separately on the left-handed and right-handed components of the quark fields. Thus, the complete symmetry of QCD with two massless quarks is $\text{SU}(2)\times\text{SU}(2)$. It happens that $\text{SO}(4)$, the group of rotations in 4 dimensions, is isomorphic to $\text{SU}(2)\times\text{SU}(2)$, so for $N = 4$, the linear sigma model has the same symmetry group as the strong interactions.)






### Question 2.A
> Analyze the linear sigma model for $m^2>0$ by noticing that, for $\lambda=0$, the Hamiltonian given above is exactly $N$ copies of the Klein-Gordon Hamiltonian. We can then calculate scattering amplitudes as perturbation series in the parameter $\lambda$. Show that the propagator is$$\Phi^i(x)\Phi^j(y)=\delta^{ij}D_F(x-y),$$ where $D_F$ is the standard Klein-Gordon propagator for mass $m$, and that there is one type of vertex given by$$\text{INSERT DIAGRAM HERE}=-2i\lambda\left(\delta^{ij}\delta^{kl}+\delta^{il}\delta^{jk}+\delta^{ik}\delta^{jl}\right)$$(That is, the vertex between two $\Phi^1$s and two $\Phi^2$s has the value $(-2i\lambda)$; that between four $\Phi^1$s has the value $(-6i\lambda)$.) Compute, to leading order in $\lambda$, the differential cross sections $d\sigma/d\Omega$, in the center-of-mass frame, for the scattering processes$$\begin{align}\Phi^1\Phi^2\to\Phi^1\Phi^2,&&\Phi^1\Phi^1\to\Phi^2\Phi^2,&&\text{and}&&\Phi^1\Phi^1\to\Phi^1\Phi^1\end{align}$$as functions of the center-of-mass energy.







### Question 2.B
> Now consider the case $m^2<0$: $m^2=-\mu^2$. In this case, $V$ has a local maximum, rather than a minimum, at $\Phi^i=0$. Since $V$ is a potential energy, this implies that the ground state of the theory is not near $\Phi^i=0$ but rather is obtained by shifting $\Phi^i$ toward the minimum of $V$. By rotational invariance, we can consider this shift to be in the $N$th direction. Write, then,$$\begin{align}\Phi^i(x)&=\pi^i(x)&i&=1,\dots,N-1,\\\Phi^N(x)&=v+\sigma(x),\end{align}$$where $v$ is a constant chosen to minimize $V$. (The notation suggests a pion field and should not be confused with a canonical momentum.) Show that, in these new coordinates (and substituting for $v$ its expression in terms of $\lambda$ and $\mu$), we have a theory of a massive $\sigma$ field and $N-1$ *massless* pion fields, interacting through cubic and quartic potential energy terms which all become small as $\lambda\to0$. Construct the Feynman rules by assigning values to the propagators and vertices:
> INSERT DIAGRAM HERE




### Question 2.C
> Compute the scattering amplitude for the process$$\pi^i(p_1)\pi^j(p_2)\to\pi^k(p_3)\pi^l(p_4)$$to leading order in $\lambda$. There are now four Feynman diagrams that contribute:
> INSERT DIAGRAM HERE
> Show that, at threshold ($\vec{p}_i=0$), these diagrams sum to *zero*. (Hint: It may be easiest to first consider the specific process $\pi^1\pi^1\to\pi^2\pi^2$, for which only the first and fourth diagrams are nonzero, before tackling the general case.) Show that, in the special case $N = 2$ (1 species of pion), the term of $\mathcal{O}(p^2)$ also cancels.




### Question 2.D
> Add to $V$ a symmetry-breaking term,$$\Delta V=-a\Phi^N$$where $a$ is a (small) constant. (In QCD, a term of this form is produced if the $u$ and $d$ quarks have the same nonvanishing mass.) Find the new value of $v$ that minimizes $V$, and work out the content of the theory about that point. Show that the pion acquires a mass such that $m_\pi^2\sim a$, and show that the pion scattering amplitude at threshold is now nonvanishing and also proportional to $a$.





---
## Question 3
> The Yukawa model is given in Peskin and Schroeder (4.112), where the Dirac Hamiltonian does not have the interaction with the photon in this case. The only interaction vertex is a triple vertex: one fermion line (solid) flowing in to the vertex, one fermion line (solid) flowing out of the vertex and a real scalar line (dashed) which can be interpreted as either flowing in or out since it is real. The direction of fermion flow is denoted by arrows on the lines.
> There are two propagators in the theory: $D_F(x-y)$ for the real scalar field, denoted by a dashed line without any arrow, and $S_F(x-y)$ for the Dirac fermion, with a solid line with a arrow indicating the direction of fermion flow. Note that $S_F(x-y)$ is a $4\times4$ matrix since it contains Dirac gamma matrices in the numerator of the integrand. Hence, the order of terms can matter.
### Question 3.A
> Draw all tree-level diagrams for the process$$\bra{\Omega}T\left\{\psi(x_1)\bar\psi(x_2)\psi(x_3)\bar\psi(x_4)\right\}\ket{\Omega}$$and write the mathematical expressions corresponding to each of them.








### Question 3.B
> Repeat this for one-loop diagrams.









---
## Question 4
> Pick one of your diagrams from [[#Question 3.A|part (a)]] of the previous problem and perform a Fourier transform on each of the external points to recast the mathematical expression in momentum space, I.e.$$\int d^4x_1\ d^4x_2\ d^4x_3\ d^4x_4\ e^{i(p_1\cdot x_1+p_2\cdot x_2+p_3\cdot x_3+p_4\cdot x_4)}\bra{\Omega}T\left\{\psi(x_1)\bar\psi(x_2)\psi(x_3)\bar\psi(x_4)\right\}\ket{\Omega}.$$Simplify the answer as much as possible.

