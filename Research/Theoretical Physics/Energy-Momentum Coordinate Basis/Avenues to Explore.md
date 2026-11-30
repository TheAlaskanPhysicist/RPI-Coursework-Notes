**Born Reciprocity**
Max Born in 1949 proposed physics should be symmetrically invariant under the exchange of spacetime coordinates and momentum coordinates $(x^\mu\leftrightarrow p_\mu)$. He hypothesized that just as special relativity bounds velocity via a spacetime metric, a reciprocal theory should bound maximum acceleration and force.

Explorations into the geometry of momentum space for quantum gravity and non-commutative geometry has been explored by Giovanni Amelino-Camelia, Laurent Freidel, and Jerzy Kowalski-Glikman.

Kähler and Symplectic Field Theories using $z^\mu=x^\mu+ik^\mu$ directly parallel geometric quantization, coherent states ,and complexified phase-spaced manifolds.




I believe that the geometry of momentum space bringing a flat spacetime (similar to what General Relativity does for the reciprocal), is a good first step. Supposing a geometry deviation infinitesimal in both spacetime and momentum for both equations, the application of such evolution operators wouldn't commute directly. I think that both spaces have curvature that cannot be represented by a singular parameter. Instead there might exist a pair of conjugate variables where the curvature is identical between them that allows the intermediary physics to be describable.

Low Energy-Momentum systems (unbounded flat momentum) that have a closed spacetime with curvature, specifically those modelable in General Relativity, seem to be a good place to start. If we found the equivalent for the High Energy-Momentum systems (closed, curved momentum), then we'd have flat spacetime unbounded. These systems are effectively the lower limits of one of the parameters being effectively 0.

The same way we have a maximum velocity (change in spacetime coordinates with respect to our dynamical variable) relating to the spacetime displacement theory, we'd expect that there exists a maximum change in spacetime frequency with respect to our dynamical variable (in our case, $\omega$ who is related to energy in QM).

From the equations of motion of the two limits of low and high energy-momentum, we could assume some perturbation of the geometry of the flat coordinate to determine how we can have simultaneously curved spaces for position and momentum. I believe that GR is as good as it is because of the energy-momentum content of the universe being relatively flat geometrically. However, in the early universe, I believe that the curvature in either coordinate may have been non-negligible, and thus an area of interest to explore.





The way we add displacements is by taking an infinitesimal displacement and adding them up along some evolution parameter. For spacetime, we use the four-displacement with the proper time as the evolution parameter as
$$\begin{align}
S&=\int\sqrt{g_{\mu\nu}(x)\ dx^\mu dx^\nu}=\int_{\tau_1}^{\tau_2}\sqrt{g_{\mu\nu}(x(\tau))\frac{dx^\mu}{d\tau} \frac{dx^\nu}{d\tau}}d\tau
\end{align}$$
Similarly, from QFT in Constant Curvature p-Space, he says we need to start with the addition of momentum. He and Max Born both think of a pseudo-Euclidean p-space similar to how spacetime has a pseudo-Euclidean x-space. Based off of infinitesimals, using Born's notation under exchange $p\leftrightarrow k$, we have that
$$\begin{align}
\sigma&=\int\sqrt{\mathrm{g}^{\mu\nu}(k)\ dk_\mu dk_\nu}=\int_{\mathcal{E}_1}^{\mathcal{E}_2}\sqrt{\mathrm{g}_{\mu\nu}(k(\mathcal{E}))\frac{dk^\mu}{d\mathcal{E}} \frac{dk^\nu}{d\mathcal{E}}}d\mathcal{E}
\end{align}$$
Our evolutionary parameter $\mathcal{E}$, which for the sake of parallels we will call proper energy, relates to how a particle in its own frame would perceive its own energy. As of right now, we cannot necessarily equate this to rest mass energy, since there might exist energies that exist in a rest frame that might not be just the rest mass. 

The classical conception of the system sis only the limiting case to describe molar bodies in spacetime, characterized by the condition that the energy and momentum are extremely small. Born also mentions the general idea that normally we have
$$\begin{align}
E_p&=\hbar\omega & p&=\hbar k &\text{and}&& E_m&=\hbar\omega_0 & p&=\hbar k_0
\end{align}$$
Effectively the condition is that the contribution of the spacetime frequency of mass is much greater than the contribution from the momentum. This would also be over a very large region of space. Effectively, the energy-momentum space for the classical limit tends to be a small region compared to the unlimited position space.

The alternative would be a small region of space where the energy-momentum space is pretty much unlimited. This corresponds to very high energies. As summary, we can have the two regimes:
$$\begin{align}
\hbar\omega&\ll\hbar\omega_0 ,& \hbar\omega&\ll\hbar\omega_0  &&\text{Small p-Space, Large x-Space, small momentum}\\
\hbar\omega&\gg\hbar\omega_0 ,& \hbar\omega&\gg\hbar\omega_0  &&\text{Large p-Space, Small x-Space, large momentum}\\
\end{align}$$
This alternate region is where nuclear processes dominate, since interactions like these seem to act effectively at a point in our modern theories (or at least a very small region) in position space. 

In these two extremal limits, we expect them to have different and independent metrics, as mentioned by Max Born. What I expect is that these limits have relatively flat metrics for the space that is smallest, the same way that Albert Einstein conjectured that local spacetime is flat. I believe it is the same for the momentum space, and thus is also nicely differentiable. Einstein and Born have then two equations that should be utilized
$$\begin{align}
R_{\mu\nu}-\dfrac{1}{2}Rg_{\mu\nu}-\Lambda g_{\mu\nu}&=-\kappa T_{\mu\nu}\\
\mathrm{P}^{\mu\nu}-\dfrac{1}{2}\mathrm{P}\mathrm{g}^{\mu\nu}-\Lambda' \mathrm{g}^{\mu\nu}&=-\kappa'\mathrm{T}^{\mu\nu}\\
\end{align}$$
Where the $\mathrm{P}$ is the Ricci curvature tensor in momentum space, and the $\mathrm{T}$ tensor depending on the curvature in p-Space that represents some analogue of a spacetime tensor the same way that $T$ represents an energy-momentum tensor. We also expect that the integrals over the non-evolutionary parameters give conserved charges
$$\begin{align}
P_\mu&=\int T_{\mu0}\ d^3x &\text{and}&& \mathrm{X}^\mu&=\int \mathrm{T}^{\mu0}\ d^3k
\end{align}$$
In a typical system of an object with a definite four-momentum, we expect it to conserve energy and physical momentum while following a geodesic in spacetime position. In the alternate sense, we expect that an object with a definite four-position to conserve its time and physical space while following a geodesic in spacetime frequency space.

What this kind of conservation shows, given what we know from typical space system, the evolution of some state in quantum field theory is related to the operator that drives the evolutionary parameter. The typical case is that the translation in $(t,x)$ coordinates are related to the $\hat{E},\hat{p}$ generators, and translation in the proper time and physical position $(\tau, \vec{s})$ are generated by $\hat{H}(\tau)=\int T_{00}\ d^3x, \hat{P}_i(\tau)=\int T_{i0}\ d^3x$. Note the difference in the spacetime coordinates and the physical operators for the generators. This comes into play later, since these correctly account for changes in either simultaneously. Now for the p-Space evolution, we expect translations in $(\omega, k)$ coordinates to be related to the $\hat{t},\hat{x}$ generators, while the changes in proper energy and physical momentum are generated by $\hat{T}(\mathcal{E})=\int\mathrm{T}_{00}\ d^3k, \hat{X}_i(\mathcal{E})=\int\mathrm{T}_{i0}\ d^3k$.

For a closed hyperspherical p-Space, being the set of all points independent of the evolutionary parameter $\mathcal{E}$, the parallel Einstein equations will have solutions for closed spaces. Therefore there exists an upper limit for frequency space. In typical space, we have effectively that a closed 4-position space has $\frac{d\vec{x}}{dt}\le c$, and likewise there must be something similar for $\frac{d\vec{k}}{d\omega}$.

From the colloquium today, I found the idea of comparing the wavelengths of things for different regimes, based on reciprocal momentum.
$$\begin{align}
\lambda&=\frac{h}{p}=\frac{1}{2\pi k}
\end{align}$$
Perhaps there's an idea where the inverse of $k$ isn't inherently just $1/k$ but some pseudoinverse or true inverse of something else, and that is the connection between the different spaces. 






Suppose that we have a translation operator for spacetime position
$$\begin{align}
e^{-i(\hat{\Omega}dt-\vec{K}\cdot d\vec{x})}\ket{t,\vec{x}}&=\ket{t+dt,\vec{x}+d\vec{x}}
\end{align}$$
where $\hat\Omega$ is the time-coordinate translation operator, and $\vec{K}$ is the position-coordinate translation operator. The only reason we split this up normally is because of our understanding of the position and time coordinates being separated, but we can instead condense this down into a 4-vector version using $K$ as the 4-position-coordinate translation operator to write:
$$\begin{align}
e^{-iK\cdot dx}\ket{x}&=\ket{x+dx}, & K\cdot dx&=\hat{\Omega}dt-\vec{K}\cdot d\vec{x}
\end{align}$$
Abstracted away, this allows for us to have this in any general coordinate system instead of necessarily flat spacetime. However, since we're looking at infinitesimal translations, lets assume that spacetime is locally Minkowski. We can factor out the differentiation with respect to a coordinate of our choice, which will become our 4-position's evolution parameter. In typical quantum mechanics, we choose this parameter to be $t$, the time coordinate, but instead we're going to assign this to the proper time. We have the gamma factor to be the equation
$$\begin{align}
\gamma&=\dfrac{dt}{d\tau}
\end{align}$$
If we take our original time evolution operator, we can arrive at
$$\begin{align}
e^{-iK\cdot dx}&=e^{-i(\hat{\Omega}dt-\vec{K}\cdot d\vec{x})}\\
&=e^{-i\left( \hat{\Omega}\frac{dt}{d\tau}-\vec{K}\cdot \frac{d\vec{x}}{dt}\frac{dt}{d\tau} \right)d\tau}\\
&=e^{-i\left( \hat{\Omega}-\vec{K}\cdot\vec{v}\right)\frac{dt}{d\tau}d\tau}\\
e^{-iK\cdot dx}&=e^{-i\gamma(v)\left( \hat{\Omega}-\vec{K}\cdot\vec{v}\right)d\tau}
\end{align}$$
This operator out the front related to the proper time is then the generator of proper time evolution for the system we're discussing, such that
$$\begin{align}
e^{-iK\cdot dx}\ket{t(\tau),x(\tau)}&=e^{-i\mathcal{W}\left(t(\tau),x(\tau)\right)d\tau}\ket{t(\tau+d\tau),x(\tau+d\tau)}\\
\mathcal{W}\left(t(\tau),x(\tau)\right)&=\gamma(\vec{v})\left( \hat{\Omega}-\vec{K}\cdot\vec{v}\right)
\end{align}$$
We could have also allowed the for evolution operator to just be the time coordinate, as this would be natural for any system trying to describe itself, so that $\gamma=1$. Then
$$\begin{align}
e^{-iK\cdot dx}&=e^{-i(\hat{\Omega}dt-\vec{K}\cdot d\vec{x})}\\
&=e^{-i\left( \hat{\Omega}-\vec{K}\cdot \frac{d\vec{x}}{dt} \right)dt}\\
e^{-iK\cdot dx}&=e^{-i\left( \hat{\Omega}-\vec{K}\cdot\vec{v}\right)dt}
\end{align}$$
This general concept should look somewhat familiar. If we were to equate the position coordinate generator operator to momentum, and look at the Legendre transform for the Hamiltonian operator, we have that
$$\begin{align}
H&=\vec{p}\cdot\dot{\vec{x}}-L &&& i\left(\vec{P}\cdot\dot{\vec{x}}-\hat{\Omega}\right)dt&=i\left(\vec{P}\cdot\dot{\vec{x}}-\hat{\Omega}(x,\partial_\mu x)\right)dt=i\hat{H}(x,p) dt
\end{align}$$
The generator of time-coordinate evolution seems awfully similar to the Lagrangian. This gives me the idea that if the operator for 4-position-coordinate transformations are parametrized by an evolutionary parameter $t$ (time), then the original time-coordinate generator is related to the Lagrangian Density so that the time evolution operator itself is the Hamiltonian as expected. What if we instead used a different coordinate axis in order to parametrize the system? Any other time-evolution axis choice can be gotten from a Lorentz transformation of the coordinate basis.



## Formalizing the Ideas (1st version)
Suppose we have the 4-position coordinate basis $x^\mu=(t,\vec{x}), x_\mu=(t,-\vec{x})$. A displacement in this 4-position can be expressed in terms of the arc length
$$\begin{align}
d\tau^2&=g_{\mu\nu}dx^\mu dx^\nu &&& c=\hbar=1
\end{align}$$
Suppose we then have some field $\Psi$, where we can choose the basis of this field at will. If the basis of choice is our typical 4-position basis, we expect that
$$\begin{align}
\left<x\middle|\Psi\right>&=\Psi(x)
\end{align}$$
To generate coordinate transformations on this field, we require generators. From a choice of origin $x$, we can infinitesimally transform the field by
$$\begin{align}
e^{-ig_{\mu\nu}(x)K^\nu(x)dx^\mu}\Psi(x)&=\Psi(x+dx)
\end{align}$$
where the metric and the 4-position generator is defined at each point in 4-position coordinates, as required by our choice of basis. To generate finite translations, we simply apply this infinitesimal transformation repeatedly until the final achieved displacement.

Suppose now we define a choice of a coordinate $\lambda$ who is dependent on 4-position coordinates as well. The naive case is that $\lambda=t$, the time coordinate. We expect that we can then write this infinitesimal transformation in a small change in that coordinate.
$$\begin{align}
d\lambda&=a_0dt+a_1dx+a_2dy+a_3dz\\
-ig_{\mu\nu}(x)K^\nu(x) dx^\mu&=-ig_{\mu\nu}(x)K^\nu(x)\left(b_0dt+b_1dx+b_2dy+b_3dz\right)\\
&=-iK^\nu(x(\lambda))\left(g_{0\nu}(x(\lambda))\frac{b_0}{a_0}+g_{i\nu}(x(\lambda))\left[b_i-a_i\frac{b_0}{a_0} \right]\frac{dx^i}{d\lambda}\right)d\lambda
\end{align}$$
Thus we have that the generator of $\lambda$-parametrized translations is
$$\begin{align}
\Lambda&=K^\nu(x(\lambda))\left(g_{0\nu}(x(\lambda))\frac{b_0}{a_0}+g_{i\nu}(x(\lambda))\left[b_i-a_i\frac{b_0}{a_0} \right]\frac{dx^i}{d\lambda}\right)\\
U(d\lambda)&=e^{-i\Lambda(x(\lambda))d\lambda}
\end{align}$$
Suppose we then define the operator $K^\nu(x(\lambda))$ to fit as we would normally expect, where
$$\begin{align}
\Lambda^0&=+K^0(x(\lambda))\left(g_{00}(x(\lambda))\frac{b_0}{a_0}+g_{i0}(x(\lambda))\left[b_i-a_i\frac{b_0}{a_0} \right]\frac{dx^i}{d\lambda}\right)\\
\Lambda^j&=-K^j(x(\lambda))\left(g_{0j}(x(\lambda))\frac{b_0}{a_0}+g_{ij}(x(\lambda))\left[b_i-a_i\frac{b_0}{a_0} \right]\frac{dx^i}{d\lambda}\right)
\end{align}$$



## Formalizing the Ideas (2nd version)
Suppose we have a general coordinate system $\chi^\mu=(\chi^0,\vec{\chi})$ such that we can parametrize all observables in this manifold. This space may, in fact, have curvature that is non-trivial, and so we must be careful in the arithmetic in order to allow for this curvature to be expressed in the language of the theory. This coordinate system could be similar to that of 4-position (up to translation and rotation), or of 4-frequency relating to the dual of the 4-position system. We can define the 4-displacement norm for this system as
$$\begin{align}
d\sigma^2&=g_{\mu\nu}(\chi) d\chi^\mu d\chi^\nu
\end{align}$$
To find finite displacements, we must integrate this quantity over some path using an evolutionary parameter, which we will write as $\lambda$ for generality. Then
$$\begin{align}
\sigma(\lambda_1;\lambda_2)&=\int_{\Gamma}\sqrt{g_{\mu\nu}(\chi) d\chi^\mu d\chi^\nu}=\int_{\lambda_1}^{\lambda_2}\sqrt{g_{\mu\nu}(\chi(\lambda))\frac{d\chi^\mu}{d\lambda}\frac{d\chi^\nu}{d\lambda}}d\lambda
\end{align}$$
For the sake of reducing clutter, we will use dot notation to indicate the derivative of something with respect to $\lambda$ (the evolutionary parameter), and so
$$\begin{align}
\sigma(\lambda_1;\lambda_2)&=\int_{\lambda_1}^{\lambda_2}\sqrt{g_{\mu\nu}(\chi(\lambda))\dot\chi^\mu\dot\chi^\nu}d\lambda
\end{align}$$
The derivative of this displacement, using the Fundamental Theorem of Calculus, is
$$\begin{align}
\dot\sigma(\lambda)&=\sqrt{g_{\mu\nu}(\chi(\lambda))\dot\chi^\mu\dot\chi^\nu}
\end{align}$$
And lastly, another derivative with respect to the evolutionary parameter is
$$\begin{align}
\ddot\sigma(\lambda)&=\frac{g_{\mu\nu}(\chi(\lambda))}{2\dot\sigma(\lambda)}\dfrac{d}{d\lambda}\left(\dot\chi^\mu\dot\chi^\nu+\dot\chi^\mu\dot\chi^\nu\right)+\frac{1}{2\dot\sigma(\lambda)}\frac{\dot{g}_{\mu\nu}(\chi)}{d\chi^\rho}\dot\chi^\rho\dot\chi^\mu\dot\chi^\nu
\end{align}$$
If the original coordinate $\chi^\mu$ is an element of the space $\mathcal{X}$, let there exist a transformed space $\mathcal{K}$ with coordinates $\kappa^\mu$. There then exists a transform $T:\mathcal{F}(\mathcal{X})\to\mathcal{G}(\mathcal{K})$ for suitable function spaces $\mathcal{F},\mathcal{G}$, then we have the transformation
$$\begin{align}
\tilde{f}(\kappa)&=T[f](\kappa)=\int_\mathcal{X}K(\kappa,\chi)f(\chi)\ d\mu_\mathcal{X}(\chi)
\end{align}$$
We can also define a second transformation $T^+:\mathcal{G}(\mathcal{K})\to\mathcal{F}(\mathcal{X})$. This isn't necessarily an inverse, since we don't need to implicitly define the function to be invertible, we instead have a Moore-Penrose pseudoinverse where
$$\begin{align}
TT^+T&=T &\text{and}&& T^+TT^+&=T^+
\end{align}$$
Since our function spaces are Hilbert spaces, we can also impose
$$\begin{align}
(TT^+)^*&=TT^+ &\text{and}&& (T^+T)^*&=T^+T
\end{align}$$
These are orthogonal projections and allow our transformations to be non-injective or non-surjective, and so more general than if we imposed that it is bijective.







## Formalizing the Ideas (3rd version)
Suppose we have a choice of coordinate basis $\mathcal{X}$. Let $X\in\mathcal{X}$ be a point in this space to define a local neighborhood $U_X\subseteq\mathcal{X}$, and within this subset we have coordinates $\chi^\mu$. Suppose we also have some object $A$ defined locally around $X$, where $A$ could be any form of mathematical object permitted by physics. Let $\mathcal{E}_X$ be the space of all admissible objects at or around $X$, where $A_X\in\mathcal{E}_X$. These objects can be, but not limited to, a scalar field, a vector field, a tensor field, a spinor or bispinor field, or a differential form.

We can also define the associated dual of $\mathcal{X}$, written $\mathcal{K}$. Let $K\in\mathcal{K}$ to define a local neighborhood $V_K\subseteq\mathcal{K}$, and within this subset we have coordinates $\kappa^\mu$. We can also propose an object $B$ to be an element of the space of permissible objects in the local region around $K$ to be $\mathcal{F}_K$. Therefore $B_K\in\mathcal{F}_K$ in region $U_K$. The important distinction is that the sets of permitted objects in a local region are not trivially related to each other, and should be considered separately.

Now introduce a transformation between these objects. If the transformation is dependent on the surrounding regions, we have
$$\begin{align}
T_{U_X,V_K}:\mathcal{E}(U_X)\to\mathcal{F}(V_K).
\end{align}$$
We now all $B=T_{U_X,V_K}[A]$ without assuming any conditions about $T$ such as being linear.

Starting with a region centered at $X$, we want to move to a neighboring point $X+dX$. In local coordinates, this is represented by $\chi^\mu\to \chi^\mu+d\chi^\mu$. However, we need a more general mechanism for how we can relate the object at $X$ to the object at $X+dX$. Introduce a local transportation operator
$$\begin{align}
\mathcal{P}_{U_X\to U_{X+dX}}:\mathcal{E}(U_X)\to\mathcal{E}(U_{X+dX})
\end{align}$$
Likewise, for the dual space, we can define a transport operator
$$\begin{align}
\mathcal{Q}_{V_K\to V_{K+dK}}:\mathcal{F}(V_K)\to\mathcal{F}(V_{K+dK})
\end{align}$$
To relate the transformations, suppose we start with an object $A_X$ at $X$, then we have two ways to reach the transformed object at the neighboring location
$$\begin{align}
A_{U_X}&&\overset{T_{U_X,V_K}}{\longrightarrow}&&
B_{V_K}&&\overset{\mathcal{Q}_{V_K\to V_{K+dK}}}{\longrightarrow}&&
B_{V_{K+dK}}\\
A_{U_X}&&\overset{\mathcal{P}_{U_X\to U_{X\pm dX}}}{\longrightarrow}&&
A_{U_{X\pm dX}}&&\overset{T_{U_{X\pm dX},V_{K+dK}}}{\longrightarrow}&&
B_{V_{K+dK}}
\end{align}$$
### Case 1: Overlapping Neighborhoods
Suppose we have two neighborhoods in $\mathcal{X}$, being $U_{X}$ and $U_{X+dX}$ such that 
$$\begin{align}
U_{X}\ \cap\ U_{X+dX}\ne\emptyset
\end{align}$$
This means that if we have an object $A$, we can describe it in terms of both local coordinates $\left.A_{U_X}\right|_{U_{X}\ \cap\ U_{X+dX}}$ and $\left.A_{U_{X+dX}}\right|_{U_{X}\ \cap\ U_{X+dX}}$. With this condition, we wouldn't require an independent transport law, since we can define some transition map that would allow converting between the two coordinates. 

### Case 2: Non-Overlapping Neighborhoods
Suppose we have two neighborhoods in $\mathcal{X}$, being $U_{X}$ and $U_{X+dX}$ such that 
$$\begin{align}
U_{X}\ \cap\ U_{X+dX}=\emptyset
\end{align}$$
If we have an object $A_{U_X}\in\mathcal{E}(U_X)$, then we require the transport operator as previously defined such that
$$\begin{align}
\mathcal{P}_{U_X\to U_{X+dX}}:\mathcal{E}(U_X)\to\mathcal{E}(U_{X+dX})
\end{align}$$
This would also open up the possibility that two different paths may give two different transportations, and so the geometry of the neighborhood may influence the outcome.




## Operator Distinguishability
Many theories put forward try to discretize spacetime, but I conjecture that spacetime is infinitely fine, but that there may exist a smallest scale where two locations can be treated as independently indistinguishable by an observer. In a way, the objects we measure in the real world arise from the coarser structure of the geometries, while the underlying spaces are still continuous.

Geometric distinction is when two points $X_1,X_2\in\mathcal{X}$ satisfy $X_1\ne X_2$. However, operational distinction would only occur when their separation is sufficiently large relative to some resolution scale. A naive idea would be to introduce a characteristic length $\ell_\mathcal{X}$, so that we have $d_g(X,X+dX)<\ell_\mathcal{X}$ where $d_g$ is the distance determined by the geometry of $\mathcal{X}$ when the distance is available. We could then have a coarser space defined by a resolution map $\pi_\ell:\mathcal{X}\to\mathcal{X}_\ell$ that may satisfy something like $\pi_\ell(X_1)=\pi_\ell(X_2)$.

It is also possible that a transformation may depend on the resolution scale, such as
$$\begin{align}
T_{U_X,V_K}^{(\ell)} ,&&
\mathcal{P}_{U_X\to U_{X+dX}}^{(\ell)} ,&&
\mathcal{Q}_{V_K\to V_{K+dK}}^{(\ell)}
\end{align}$$
There could also be resolution-dependent geometry. Suppose the geometry we infer depends on the resolution at which we examine the space
$$\begin{align}
g_{\mu\nu}=g_{\mu\nu}(\chi;\ell) &&& h_{\mu\nu}=h_{\mu\nu}(\kappa;\ell)
\end{align}$$
The general concept of what I'm getting at is the length scale doesn't have to be a characteristic length, more that the relationship between some length scales for space and its dual gives back what we see as the uncertainty principle
$$\begin{align}
\mathcal{U}(\ell_\mathcal{X},\ell_\mathcal{K})\ge C
\end{align}$$
for some constant $C$ akin to the $\hbar/2$ of the typical uncertainty principle. 

## Closed-Loop Transport
Suppose we have the operators
$$\begin{align}
T_{U_X,V_K}&:\mathcal{E}(U_X)\to\mathcal{F}(V_K) &&&
\mathcal{P}_{U_X\to U_{X+dX}}&:\mathcal{E}(U_X)\to\mathcal{E}(U_{X+dX})\\
T_{U_X,V_K}^+&:\mathcal{F}(V_K) \to\mathcal{E}(U_X) &&&
\mathcal{Q}_{V_K\to V_{K+dK}}&:\mathcal{F}(V_K)\to\mathcal{F}(V_{K+dK})
\end{align}$$
We expect that if we translate that the process of these transformations is semi-reversible, where the inverse might not necessarily be the same as translation backwards, but at a minimum it is related to such a transformation
$$\begin{align}
T_{U_X,V_K}T_{U_X,V_K}^+T_{U_X,V_K}A_{U_X}&=T_{U_X,V_K}A_{U_X}\\
T_{U_X,V_K}^+T_{U_X,V_K}T_{U_X,V_K}^+B_{V_K}&=T_{U_X,V_K}^+B_{V_K}
\end{align}$$
We can also translate in position then frequency, or to translate frequency then position
$$\begin{align}
T_{U_{X+dX},V_{K+dK}}^+\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X+dX},V_K}\mathcal{P}_{U_X\to U_{X+dX}}A_{U_X}&=R_\text{forwards}\\
\mathcal{P}_{U_X\to U_{X+dX}}T_{U_{X},V_{K+dK}}\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X},V_K}A_{U_X}&=R_\text{backwards}
\end{align}$$
Whether these two are identical is left for interpretation, but given that these generally correspond to an uncertainty relation between two dual parameters, I would expect that these do not give the same results, and that the difference gives a deviation. We can also work our way backwards from this final state to get
$$\begin{align}
T_{U_{X},V_{K}}^+\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X},V_{K+dK}}\mathcal{P}_{U_{X+dX}\to U_{X}}A_{U_{X+dX}}&=R_\text{forwards}'\\
\mathcal{P}_{U_{X+dX}\to U_X}T_{U_{X+dX},V_{K}}\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X+dX},V_{K+dK}}A_{U_{X+dX}}&=R_\text{backwards}'
\end{align}$$
Following the process backwards along the same contour should give the same result, and so we impose that the following conditions are maintained
$$\begin{align}
\mathcal{P}_{U_{X+dX}\to U_X}T_{U_{X+dX},V_{K}}\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X+dX},V_{K+dK}}T_{U_{X+dX},V_{K+dK}}^+\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X+dX},V_K}\mathcal{P}_{U_X\to U_{X+dX}}&=1\\
T_{U_{X},V_{K}}^+\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X},V_{K+dK}}\mathcal{P}_{U_{X+dX}\to U_{X}}\mathcal{P}_{U_X\to U_{X+dX}}T_{U_{X},V_{K+dK}}\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X},V_K}&=1
\end{align}$$
It also means that if we go around clockwise ($X\to K\to X\to K$), we get that
$$\begin{align}
\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X},V_{K+dK}}\mathcal{P}_{U_{X+dX}\to U_X}T_{U_{X+dX},V_{K+dK}}^+\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X+dX},V_K}\mathcal{P}_{U_X\to U_{X+dX}}&=C_1\\
\end{align}$$
Or we can go around counterclockwise ($K\to X\to K\to X$)
$$\begin{align}
\mathcal{P}_{U_{X+dX}\to U_X}T_{U_{X+dX},V_K}^+\mathcal{Q}_{V_{K+dK}\to V_K}T_{U_{X+dX},V_{K+dK}}\mathcal{P}_{U_X\to U_{X+dX}}T_{U_{X},V_{K+dK}}^+\mathcal{Q}_{V_K\to V_{K+dK}}T_{U_{X},V_K}&=C_2
\end{align}$$
The commutator (as in the choice to go clockwise vs counterclockwise, then should be double the uncertainty in the parameter, as in
$$\begin{align}
[C_1,C_2]=2C(U_X,V_K)
\end{align}$$





I wonder if the same way that the change in space with respect to proper time is a velocity, and that motion is along geodesics in curved spacetime, I wonder if there's an analogous understanding that a change in momentum in proper time is an acceleration (force), and that acceleration is along geodesics in curved frequency space. I.e. we have the two simple cases of |v|>0 but a=0, as well as |v|=0 but |a|>0, then perhaps a true model of motion is the relationship between the two curved manifolds simultaneously occurring

It would also mean that accelerations should have a maximum value akin to how velocity has a maximum value too. The idea basically is that spacetime curvature leading to an acceleration is fictious, but that physical acceleration might actually be a result of a momentum curvature and thus could be discernable from an inertial frame by this geometry.

If an acceleration in spacetime due to gravity is fictitious, and that the only stresses are tidal forces, then perhaps there's something similar in momentum space. Maybe the velocity has a similar characteristic. Interestingly if we care about forces/acceleration, we're doing $dP/d\tau$, compared to velocity $dX/d\tau$, but that would also mean we might have the analogous $dP/d\omega\simeq E$ and $dX/d\omega$ being some other variable. This would mean that Velocity and Acceleration are related similar to how Mass and some other parameter do.

