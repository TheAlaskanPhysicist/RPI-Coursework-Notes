


1. Outline Slide
2. Summary of the topic/model
	1. Terms to use
	2. Limitations
	3. Why we're using this model
3. Idea: Loop Diagram?
	1. Nice Diagrams would be good for a presentation
4. Details about the implementation
5. Goal of the topic/model with the way it was implemented
6. Results when testing on real systems

---


From your two ways that you applied the model, did you use AER for the sampling Qiskit systems? Did you use any noise profiles in particular?

Were the results just run once or run multiple times for the sampling one? What were the error bars on these?

How do the p-layers scaling change with the number of qubits beyond 4?










The modeling I've been doing for approximately up with the throttle over time acts like a magnetic field that changes over time in a system that might not just be a linear increase. Solving those kinds of systems might be helpful for finding $h_i(t)$ for the Localized version from the interdependency.




A model that treats points in spacetime akin to a network that is fully connected with weights related to the two-point correlation function that can also be dependent on path. Given a space manifold and a momentum manifold, how can the simultaneous curvatures leads to a two-point correlator that lead to "construct and destructive interference" from the fact that both are curved instead of just one being assumed to be flat in one of the asymptotic limits of high or low energy.




Showing a graph for the change of basis from position to momentum space, showing that the entropy of the system is minimized for the kernel of the convolution between each other, which is a Gaussian, and how that minimal value relates to the uncertainty principle. The functional change of basis can vary but we use the infinitesimal approximation of using $e^{\pm ipx}$ for cases of $\hat{p}\cdot dx$ and $\hat{x}\cdot dp$. We need a nice animation of the spread of position leads to a narrowing of momentum, and vice versa, so that the minimum system leads to maximal uncertainty in one or the other, as opposed to classical systems where both can be perfectly defined. For classical systems, we basically have that both space manifolds are independent, so a curvature in momentum space for classical systems should be disjoint. For quantum mechanics, however, we need a notion of a commutator of the two manifolds with each other related to $i\hbar$. 
1. Show that the Gaussian is the minimum of the uncertainty product.
	1. For some perturbation from a Gaussian, it always increases.
2. Systems tend to devolve into Gaussians because it is the kernel of the Fourier transform for classical Quantum Mechanics. For some other transform, there may exist another kernel that it would devolve into.
3. The Gaussians are probably the true minimum in the limit that we have classical position and momentum systems, I.e. no general relativity and no curvature in either space or momentum manifolds.



Let's use the notation $\mathcal{G}_i$ to be the operator that generates $i$. For my models, then we have things like:
$$\begin{align}
\ket{x+dx}&=e^{-i\mathcal{G}_x(x)dx}\ket{x}\\
\ket{p+dp}&=e^{-i\mathcal{G}_p(p)dp}\ket{x}\\
\end{align}$$
For typical evolution systems, we can write these position and momenta in terms of an evolutionary parameter, namely $t,E$, and so:
$$\begin{align}
\ket{x+dx}
&=e^{-ig_{\mu\nu}\mathcal{G}_x^\nu(x)dx^\mu}\ket{t,\vec{x}}\\
&=e^{-ig_{\mu\nu}\mathcal{G}_t^\nu(x)dt-ig_{jk}\mathcal{G}_\vec{x}^k(x)dx^j}\ket{t,\vec{x}}\\
\ket{t+dt,\vec{x}+d\vec{x}}&=e^{-i\left(g_{\mu\nu}\mathcal{G}_t^\nu(x)+g_{jk}\mathcal{G}_\vec{x}^k(x)\frac{dx^j}{dt}\right)dt}\ket{t,\vec{x}}\\
\Aboxed{\hat{H}&=g_{\mu\nu}\mathcal{G}_t^\nu(x)+g_{jk}\mathcal{G}_\vec{x}^k(x)\frac{dx^j}{dt}}
\end{align}$$
