---
layout: default
title: "9. Optimization and AI: What are companies doing today?"
nav_order: 4
date: 2026-12-22
reading_time: 20  # minutes
---
 
 
{% include chapter-label.html %}

# Optimisation and AI: What are companies doing today? 
{: .no_toc }


{% include reading-info.html %}

### Contents
{: .no_toc }
{: .mini-header } 

- TOC
{:toc}




The [earlier chapter on quantum applications](https://introtoquantum.org/essentials/applications-overview/#4-optimisation-and-machine-learning) discussed whether quantum computers can offer practical speedups for optimisation and AI. We concluded that this is a subtle case and that it is still unclear how much utility quantum computers can provide in these fields. Still, a large body of literature claims some form of near-term speedup in specific quantum applications. What’s really going on here?

This chapter aims to build a more detailed intuition of how different organisations are exploring quantum applications. We will assess some example research papers, examine the problems they tackle, and analyse how convincingly they point to quantum utility. Moreover, we will look at the most fruitful directions for finding new and useful quantum algorithms. But before we dive into these details, let’s take a step back and ask ourselves: what must a quantum algorithm do to be a genuine improvement over its classical counterpart?

## Comparing Algorithms and Oranges

It is not straightforward to compare two algorithms. Perhaps one is faster on a particular computer, while another works better on a phone. Maybe one is best written in programming language A, and the other in language B. Computer scientists don’t like dealing with such tedious details and resort to simply counting the number of fundamental computational steps an algorithm takes. In other words, they abstract away the actual computer and see the algorithm as a purely mathematical sequence of well-defined steps. Admittedly, the precise definition of step is still vague and machine-dependent. Therefore, algorithms are compared by their ‘[**asymptotic complexity**](https://en.wikipedia.org/wiki/Asymptotic_computational_complexity)’ (or: ‘asymptotic scaling’), which describes how the required number of steps grows as the problem becomes increasingly complex. What do we mean by a more complex problem? Intuitively, this is the case when an algorithm receives more data to parse, like larger numbers to factor, more locations on a map to route through, larger molecules to simulate, and so forth. The relative increase in the number of steps turns out to be completely machine-independent, allowing a fair comparison. Scientists use a systematic language to describe asymptotic scaling called [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) (see the Box ‘What does asymptotic runtime mean?’ in the [chapter on applications](https://introtoquantum.org/essentials/applications-overview/#how-can-we-compare-different-types-of-speedups)), making it straightforward to recognise and compare the efficiency of algorithms.

From the perspective of asymptotic scaling, a broad spectrum of quantum algorithms exists that could speed up optimisation tasks. Scientifically, it is downright fascinating that these algorithms can provide such advantages, using the laws of exotic physics to save trillions of computational steps. However, this book is about quantum computing for *business*, so while we appreciate the marvels of nature, at the end of the day, we want to know what the most *practical* way to solve our problems is. No matter what abstract mathematics says, all we care about is the actual wall clock time for our specific niche of problems.

At this point, the competition from classical computers becomes fierce. Today’s processors from companies like AMD or Nvidia are so incomprehensibly fast that a quantum algorithm must be quite special before it can overcome the relative slowness of a quantum computer. Moreover, quantum computers will have a fair amount of overhead from error correction that conventional computers don’t have to worry about. If we’re looking at wall clock time, the race between quantum and classical is much tighter!

Even when we compare *classical* algorithms, asymptotic complexity isn’t always the best indicator. For example, the [Coppersmith-Winograd](Coppersmith-Winograd) algorithm can multiply huge matrices relatively efficiently – asymptotically, it’s much faster than the naïve brute-force methods used today. Large matrices are abundant in computationally hungry fields like engineering and AI, so one might expect Coppersmith-Winograd to be widely adopted. Nevertheless, it appears that hardly any professional software implementations actually use this algorithm, nor any of its relatives.[^71] It turns out to be difficult to work with and enabling its speedup requires even larger matrices than we handle today. Asymptotic complexity is a useful tool, but no silver bullet.

Moreover, the theory of asymptotic complexity is unsuitable when comparing heuristic algorithms. For example, a class of problems that we call ‘NP-complete’ is hard to solve in theory, while we have software tools like [Gurobi](https://www.gurobi.com/) and [CPLEX](https://www.ibm.com/products/ilog-cplex-optimization-studio/cplex-optimizer) that solve such problems quite well on a daily basis.

The only truly fair comparison is **benchmarking**. It involves standardised tests to indicate the performance of an algorithm or a machine. The tests could be as simple as a set of reference problems that should be solved as quickly as possible. For example, supercomputers are commonly compared through the [LINPACK](https://en.wikipedia.org/wiki/LINPACK) benchmark, whereas algorithms for the Traveling Salesman Problem can be tested in [TSPlib](http://comopt.ifi.uni-heidelberg.de/software/TSPLIB95/). The field of AI has been playing this game for a long time, focusing on fuzzy problems like producing natural English texts or recognising what’s on an image – stuff that’s hard to formally define in mathematics. For example, neural network architectures for image recognition cannot be taken seriously until they have been tested on standardised datasets like [MNIST](https://en.wikipedia.org/wiki/MNIST_database) and [ImageNet](https://www.image-net.org/).

To assess the advantage of quantum computers, we’ll need to compare them to classical machines in similar benchmarks. Unfortunately, today’s hardware is far from adequate, and, so far, the best comparisons are based on resource estimates and heuristic arguments. Today, it seems nearly impossible to prove the utility of a quantum optimisation algorithm.

Nevertheless, it is not hard to find articles that boldly claim a business-ready speedup with just a few thousand noisy qubits, and we strongly recommend being sceptical about such sources. There are many ways in which such results can be misleading. For example, many articles merely report that a quantum computer *can* solve a problem but fail to quantify how fast or accurate it is in comparison to the best-known classical method. These articles can still have very suggestive titles that make one believe that a quantum computer is faster. Sometimes, researchers compare their quantum algorithm only to ‘weak’ contenders, like classical brute force search or a simplified algorithm that’s rarely used in practice. Such situations are likely to occur when analysing some obscure dataset or solving a problem that nobody has seriously looked at before. Occasionally, a quantum algorithm is benchmarked against a classical machine learning model trained by the same researchers. Optimising AI methods is finicky, and such reports make us sceptical about whether the classical method was treated just as carefully as the quantum approach. All of these examples indicate the importance of testing quantum algorithms against well-studied classical approaches.

This all sounds quite negative, but we still see it as a positive development when companies perform early explorations of quantum algorithms, often testing accessible algorithms like variational circuits on sector-specific toy problems. Quantum computing can be incredibly complex, and it will take time to gain experience, train a qualified workforce, and tackle all the barriers that stand in the way of taking a quantum algorithm to production. It would be best for the field if everyone is honest when the outcome of a proof-of-concept is primarily a set of learned lessons, without inflating the result as a revolutionary speedup.

To conclude, quantum algorithms will need to prove their worth in standardised benchmarks, similar to how leading AI methods are assessed today. While we are waiting for the hardware to mature, the most relevant information comes from rigorous resource estimates. One should be careful with claims purely based on an algorithm's performance on relatively small-scale problems.

[^71]: For example, see this discussion on StackOverflow: <https://mathoverflow.net/questions/101531/how-fast-can-we-really-multiply-matrices/>.

### Further reading
{: .no_toc }

- The scientific paper ‘[Better than classical? The subtle art of benchmarking quantum machine learning models](https://arxiv.org/abs/2403.07059)’ performs a systematic test on several quantum machine learning models.

- Olivier Ezratty proposes [a framework to assess quantum computer case studies](https://www.oezratty.net/wordpress/2023/a-framework-to-analyze-quantum-computing-case-studies/).

- [Metriq](https://metriq.info/) is a platform that collects several early quantum benchmarks.

- (Technical) The [Quantum Economic Development Consortium](https://quantumconsortium.org/) (QED-C) proposes [benchmarks based on several optimisation tasks](https://arxiv.org/abs/2302.02278).

- [Microsoft Azure features a resource estimator](https://quantum.microsoft.com/en-us/insights/education/concepts/resource-estimation) that helps gauge the number of qubits and the amount of time needed to run certain quantum algorithms.

## Where should we look for a new killer application?

Well, we simply don’t know! However, some useful technical hints may be:

- We’d most likely require an *exponential,* a large *polynomial*,* *or some *heuristic *speedup. This is much more likely achieved on problems where we don’t already know very efficient classical algorithms. 

- When reading data is a limiting factor (for example, in big data applications), quantum computers appear to be relatively slow. Getting the data into a quantum computer seems to take at least as long as processing the data on a much cheaper supercomputer. This holds, for example, when searching through a large database, but also for data-intensive simulations like weather forecasting. 

- Similarly, if the desired output is a large amount of data (such as a very large list or table), then a quantum computer is likely not efficient. Most quantum algorithms look at a global property of a function or dataset that can be encoded in a very small output (like Deutsch-Jozsa or Shor’s algorithm when interpreted as finding the period of a function). 

- Some people would say that if quantum computers are not ‘faster’, perhaps they might solve a problem ‘more accurately’ (for example, they might produce a more reliable forecast). However, when we look at speedups, then accuracy is already taken into account: we compare the number of needed to achieve a given accuracy. 

- Classical computers are already incredibly fast, and the bottleneck for many real-world computational problems is not in a computer’s clock speed. If an application does require a supercomputer today, then it’s unlikely that anyone will invest in a quantum computer soon.

## Examples of results in different sectors

To gain further understanding of the commercial applications of quantum computers, we reach a point where we can no longer provide any generic wisdom. The best way to understand this field is by looking at various examples. In this section, we present three industries that are commonly mentioned in the context of quantum applications: pharmaceuticals, finance, and energy. For each of these, we briefly highlight typical use cases and discuss one or two technical reports.

The reports are picked for no particular reason except that they should provide a decent amount of technical information – much more than a typical press release or blog post would. Moreover, these reports cover a broad spectrum of results, tackling different problems, featuring different types of companies, and taking different perspectives on the degree of utility that quantum computers would offer. We limit ourselves to use cases in optimisation and AI, because quantum simulation and cybersecurity are already covered in more depth in different chapters.

{: .note }  
The application areas and use cases highlighted here are speculative: there is no hard guarantee that quantum computers will offer significant advantages for these applications. We selected the examples below because they have notable *potential*, meaning that further investigation is justified (and will likely happen in the following years).  
Moreover, this section is meant to give examples, and it’s far from exhaustive.

### Pharmaceutical industry & health
{: .no_toc }

The pharmaceutical sector seems willing to make long-term investments, mainly because IP and patents can be very profitable. Indeed, the larger corporations file [some 50–100 ‘quantum’ patents each year](https://www.clinicaltrialsarena.com/features/quantum-computers-drug-development/).[^72] Part of the enthusiasm is justified because computational chemistry R&D is part of their core business. The broader health industry, including parties like hospitals and manufacturers of medical equipment, may have less focus on quantum simulations but are still frequently mentioned.

Some of the most studied themes include:

- Computer-aided drug discovery, where a (quantum) computer simulates how a proposed drug reacts with compounds in the human body. In particular, quantum-mechanical interactions may be relevant when estimating the binding strength between a drug and biological compounds;

- Optimising strategies for drug synthesis;

- Simulation of the molecular spectra expected in NMR or spectroscopy experiments.

Even though the chemical nature of drug design lends itself well to exponential speedups, some restraint is warranted. The most important quantum speedups are expected for *strongly correlated systems *that exhibit large amounts of superposition and entanglement. A [recent overview article](https://www.nature.com/articles/s41567-024-02411-5) states the following about drug design:[^73]

> \[Classical methods\] offer good-enough accuracy for most systems. This is because most oral drugs are small closed-shell organic molecules (they need to pass through the gut wall to be absorbed) which generally lack strong correlation.

This leads them to conclude:

> \[I\]f the advantage of quantum computers is limited to strongly correlated systems, they might have limited practical significance in drug design.

Nevertheless, there are still plentiful computational challenges that classical computers haven’t solved, both in the areas of quantum simulation and optimisation. Whether quantum computers will address just a small niche of strongly correlated systems or prove to have broader applicability is still an open question.

[^72]: Newton, W. (2023) ‘Quantum medicine: how quantum computers could change drug development’, *Clinical Trials Arena*, 24 February. <https://www.clinicaltrialsarena.com/features/quantum-computers-drug-development/>.

[^73]: Santagati, R. *et al.* (2024) ‘Drug design on quantum computers’, *Nature Physics*, 20(4), pp. 549–557. <https://doi.org/10.1038/s41567-024-02411-5>.

#### Example results
{: .no_toc }

<div class="examplepaper" markdown="1">

**Exploring the Advantages of Quantum Generative Adversarial Networks in Generative Chemistry**

The paper is based on Generative Adversarial Networks (GAN), where two neural networks are trained simultaneously. One network is a ‘discriminator’, which has to detect whether a structure (graph) of a molecule derives either from a fixed dataset or whether it is created by the other network, the ‘generator’. By training both networks in parallel, they become increasingly adept at their task, such that eventually, the generator mimics natural molecule structures very accurately.

The paper constructs the GANs partially from **variational quantum circuits** (VQC) and sees improvements in some benchmarks. Note that this has only been tested for relatively small molecules.

My subjective view is that this looks like an overall interesting approach. The abstract does get us sceptical due to a claim that the authors ‘demonstrate the quantum advantage of a VQC in the discriminator of GAN’ because the VQC performs certain tasks better than a classical neural network while using fewer internal parameters. A comparison to just one self-written classical contender is never fair. Moreover, a quantum model with fewer parameters can still take more time and resources to train or optimise.

- Press release: <https://zapata.ai/news/zapata-foxconn-insilico-medicine-university-toronto-quantum-generative-ai-for-drug-discovery/>.

- Paper reference: Kao, Po-Yu, Ya-Chu Yang, Wei-Yin Chiang, Jen-Yueh Hsiao, Yudong Cao, Alex Aliper, Feng Ren, et al. ‘Exploring the Advantages of Quantum Generative Adversarial Networks in Generative Chemistry’. *Journal of Chemical Information and Modeling* 63, no. 11 (12 June 2023): 3307–3318. <https://doi.org/10.1021/acs.jcim.3c00562>.

- Organisations involved: Insilico Medicine, Foxconn, Zapata.

</div>

<div class="examplepaper" markdown="1">

**Hybrid Quantum Image Classification and Federated Learning for Hepatic Steatosis Diagnosis**

In this work, the authors train a neural network to assess photos of livers with the aim of diagnosing non-alcoholic fatty liver disease (NAFLD). They compare a standard (classical) convolutional neural network with a ‘hybrid’ model that contains a variational quantum layer. The paper claims that the quantum version is more accurate by 1.8 percentage points.

My personal evaluation would be quite positive if it weren’t for an important detail that the quantum layer uses just five qubits. It seems unlikely that such an architecture would outperform classical methods in a fair comparison, especially because simulating five qubits is trivial for a classical computer. A possible explanation is that the classical network wasn’t properly optimised (and the paper doesn’t share the necessary details to check this). This hypothesis seems supported by one of the paper’s own plots, where the classical model’s accuracies drop when it gains access to more training data. This shows why it’s important to compare algorithms on well-studied benchmarks.

- Press release: <https://www.einpresswire.com/article/735111499/quantum-algorithm-outperforms-current-method-of-identifying-healthy-livers-for-transplant>.

<!-- -->

- Paper reference: Lusnig, Luca, Asel Sagingalieva, Mikhail Surmach, Tatjana Protasevich, Ovidiu Michiu, Joseph McLoughlin, Christopher Mansell, et al. ‘Hybrid Quantum Image Classification and Federated Learning for Hepatic Steatosis Diagnosis’. *Diagnostics* 14, no. 5 (6 March 2024): 558. <https://doi.org/10.3390/diagnostics14050558>.

<!-- -->

- Organisations involved: Terra Quantum, University of Trieste

</div>

#### See also:
{: .no_toc }

- (Scientific overview article) ‘[*Drug design on quantum computers’*](https://www.nature.com/articles/s41567-024-02411-5), open access: <https://arxiv.org/abs/2301.04114>).

- (Scientific overview article) *‘[Quantum Computing for Molecular Biology](https://doi.org/10.1002/cbic.202300120)*’.

### Finance
{: .no_toc }

There is an extensive body of literature on applications in the financial services sector. Our intuition tells us that this is mainly thanks to two top-down reasons: small algorithmic improvements can quickly lead to large monetary gains, and institutions like banks have relatively long investment horizons, making them more willing to invest in technologies that could be several years away. Unfortunately, at this point, there is little evidence for rigorous exponential speedups in this sector, so the focus is primarily on polynomial and heuristic improvements.

Some of the most commonly studied themes include:

- Optimising investment portfolios (for high profit and low risk);

- Analysing risk and studying future market scenarios;

- Estimating the price of complex assets, such as options;

- Fraud detection.

#### Example results
{: .no_toc }

<div class="examplepaper" markdown="1">

**Quantum Deep Hedging**

A hedge is an investment chosen specifically to offset the potential for loss in other investments. For example, a bank with many assets in a volatile market might also invest in a sector that typically moves in the opposite direction. The problem can be cast in a conventional reinforcement learning framework, where a computer program makes virtual investment decisions and receives rewards depending on its performance, allowing it to learn better strategies. Deep hedging is an existing classical method to train a good software agent using deep (multi-layer) neural networks.

This paper investigates the potential of quantum computers in this area. Amongst other things, the authors replace certain network layers with quantum variants. Compared to the classical approach, they achieve comparable scores while using fewer trainable parameters. They also produce qualitatively different investment strategies, hence offering something unique compared to the conventional approach. The new methods are tested on Quantinuum’s H1–1 and H1–2 trapped ion computers using up to 16 qubits.

Our subjective interpretation is that this is an interesting and sound paper that focuses on rigorous analysis rather than extravagant claims. As a downside, we are not aware of any standardised benchmark in this field, nor is there evidence that the quantum approach could lead to faster computation times (as the reduction in parameters suggests).

- Press release: <https://www.jpmorgan.com/technology/news/jpmorganchase-qcware-evolve-hedging-for-a-quantum-future>.

- Paper reference: Cherrat, El Amine, Snehal Raj, Iordanis Kerenidis, Abhishek Shekhar, Ben Wood, Jon Dee, Shouvanik Chakrabarti et al. ‘Quantum Deep Hedging’. *Quantum* 7 (29 November 2023): 1191. <https://doi.org/10.22331/q-2023-11-29-1191>.

- Organisations involved: JPMorgan Chase, QCWare, Université de Paris

</div>

<div class="examplepaper" markdown="1">

**Quantum portfolio optimisation by Citi Innovation Labs and Classiq**

The portfolio optimisation problem is as follows. You receive a list of possible stocks you may invest in and a *probabilistic* outlook of their expected gains and volatility (i.e. the riskiness of the stock). The gains can be correlated. Given that you’re allowed only to take a certain amount of risk, what would be the optimal set of stocks to invest in?

In this work, the authors optimise assets using the Quantum Approximate Optimisation Algorithm, an example of a variational quantum circuit. There are no methodological innovations, but the authors do a good job of combining existing building blocks into a full end-to-end implementation: the algorithm is written in a high-level software package (by Classiq), using real-world data (by Yahoo finance) in a standard Python data processing pipeline (using Pandas), and running the resulting quantum program through the cloud (through AWS, albeit on a classical simulation in this case). There is no comparison with any classical methods.

In our subjective interpretation, this is more a marketing outing (showcasing the technical wit of the parties involved) than a newsworthy result. Nonetheless, several news outlets picked this up, most likely thanks to the large companies involved.

- Press release: <https://www.classiq.io/insights/citi-and-classiq-advance-quantum-solutions-for-portfolio-optimization-using-amazon-braket>.

- Blog reference: ‘Citi and Classiq Advance Quantum Solutions for Portfolio Optimization Using Amazon Braket \| AWS Quantum Technologies Blog’, 7 February 2024. <https://aws.amazon.com/blogs/quantum-computing/citi-and-classiq-advance-quantum-solutions-for-portfolio-optimization/>.

</div>

#### See also:
{: .no_toc }

- Deloitte studied whether quantum computers can break cryptocurrencies like [Bitcoin](https://www2.deloitte.com/nl/nl/pages/innovatie/artikelen/quantum-computers-and-the-bitcoin-blockchain.html) and [Ethereum](https://www2.deloitte.com/nl/nl/pages/risk/articles/quantum-risk-to-the-ethereum-blockchain.html). In short, there is no advantage to mining, but money could be stolen from unprotected addresses.

- (Scientific overview article featuring JP Morgan researchers) ‘[*Quantum computing for finance*](https://www.nature.com/articles/s42254-023-00603-1)’, (open access: <https://arxiv.org/abs/2307.11230>).

- (Scientific overview article featuring QC Ware researchers) ‘[*Prospects and challenges of quantum finance*](https://arxiv.org/abs/2011.06492)’.

### Energy
{: .no_toc }

The energy sector is another branch where we see much enthusiasm for quantum technologies, possibly because the sector generally focuses heavily on new innovations to transition away from fossil fuels. It comprises various parties involved in the production and distribution of electricity, gas, and oil, making for a diverse community of utility organisations, petrochemical industries, shipping companies, and many others.

We make a distinction between two types of use cases: those based on quantum simulation (chemistry and material science) and those based on optimisation and AI.

Optimists will point out that there is much potential for large speedups in chemical R&D, which could be one of the earlier application areas. Commonly studied applications are, for example:

- The development of new battery types, which ideally have a high capacity and low weight, cause limited pollution, are recyclable, and rely primarily on materials that are not too difficult to acquire. Better batteries have obvious uses in consumer electronics, electric vehicles, load balancers and emergency power supplies.

- Efficient water splitting: refining the production of hydrogen gas from plain water. The hydrogen itself can be used as high-capacity fuel.

- Finding carriers for hydrogen fuel. These carriers can absorb hydrogen such that it becomes faster, easier or safer to transport.

- Simulations of nuclear fission or fusion, contributing to improved reactor designs.

In its current state, the optimisation side has the obvious issue of relying on polynomial or heuristic speedups. Nevertheless, there is a broad range of high-performance computing challenges waiting to be solved. Some of the most-studied quantum use cases include:

- Management of electricity grids. This includes balancing the load over different cables/stations (such that currents remain in a safe range and losses are limited), simulating exotic situations, and computing the optimal placement of new electricity lines.

- Prediction of electricity supply and demand.

- Electricity price forecasting.

- Finding optimal sites for oil and gas extraction.

#### Example results
{: .no_toc }

<div class="examplepaper" markdown="1">

**Practical Quantum K-Means Clustering: Performance Analysis and Applications in Energy Grid Classification**

K-means clustering is a widely used unsupervised learning problem. Given a set of datapoints, can we group these into k different clusters, such that all the vectors in a cluster are ‘similar’? Here, ‘similar’ means that the distance between two datapoints (vectors) is small.

The paper applies this to the context of the German low-voltage electricity grid. They selected 1037 regions that they call ‘subgrids’, and gathered 26 characteristics for each of these. Example characteristics are the average (non)-renewable energy load, operating voltage, power line thickness, and so forth. The goal is to identify subgrids that are similar, which has applications in predictive maintenance: it can be expected that similar subgrids will experience similar failures.

Unsurprisingly, the paper concludes that small datasets with few clusters gave the most reliable results, as noisy quantum computers struggle with larger problems. The paper is honest about the fact that, at this moment, quantum computers offer little advantage over classical methods. The goal is to look ahead and build experience before executing these algorithms on more powerful devices in the future.

- Paper reference: DiAdamo, Stephen, Corey O’Meara, Giorgio Cortiana, and Juan Bernabé-Moreno. ‘Practical Quantum K-Means Clustering: Performance Analysis and Applications in Energy Grid Classification’. *IEEE Transactions on Quantum Engineering* 3 (23 June 2022): 1–16. <https://doi.org/10.1109/TQE.2022.3185505>.

- Organisations involved: E.ON Digital Technology, Technische Universität München

</div>

#### See also
{: .no_toc }

- (Scientific overview article) ‘[*Quantum Computing and Simulations for Energy Applications: Review and Perspective*](https://doi.org/10.1021/acsengineeringau.1c00033)’.s

## Further reading

- Some news websites report on new developments in quantum applications. For example, [*Quantum Computing Report*](https://quantumcomputingreport.com/news/)) covers mostly business-oriented news, while *[Quanta Magazine](https://quantamagazine.org/)* takes a more scientific perspective.

- The Quantum Application Lab describes how it [tackles several real-world problems with quantum computers](https://quantumapplicationlab.com/results/) in well-written and accessible blog posts.

- XPRIZE runs a [competition to design and employ quantum algorithms](https://www.xprize.org/prizes/qc-apps) that address global challenges.

<!-- -->

- (YouTube, technical) Ronald de Wolf presents an in-depth [overview of known speedups in quantum optimisation algorithms](https://www.youtube.com/watch?v=1-2LIopvNIk) aimed at viewers with a strong mathematics background.

- (Scientific overview article) In ‘[*Quantum Optimization: Potential, Challenges, and the Path Forward*](https://arxiv.org/abs/2312.02279)’, a large group of researchers discuss the field’s open questions and elaborate on the importance of benchmarking.

