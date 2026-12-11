import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add(
	{
		reducedMotion: "(prefers-reduced-motion: reduce)",
		anyMotion: "(prefers-reduced-motion: no-preference)",
	},
	(context) => {
		const { reducedMotion } = context.conditions;
		const progress = document.querySelector("#reading-progress");

		if (reducedMotion) {
			gsap.set(".reveal, .page-banner, .hero__content > *", {
				clearProps: "all",
			});
			return;
		}

		if (document.querySelector(".hero")) {
			gsap
				.timeline({ defaults: { ease: "power2.out" } })
				.from(".hero__content > *", {
					y: 24,
					autoAlpha: 0,
					duration: 0.7,
					stagger: 0.12,
				})
				.from(
					".hero__art",
					{ y: 28, autoAlpha: 0, duration: 0.85 },
					"-=0.45",
				);
		}

		const pageHeader = document.querySelector(".page-banner");
		if (pageHeader) {
			gsap.from(pageHeader, {
				y: 30,
				autoAlpha: 0,
				duration: 0.75,
				ease: "power2.out",
			});
		}

		gsap.utils.toArray(".reveal").forEach((element) => {
			gsap.from(element, {
				y: 34,
				autoAlpha: 0,
				duration: 0.7,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					once: true,
				},
			});
		});

		if (progress) {
			gsap.to(progress, {
				scaleX: 1,
				ease: "none",
				scrollTrigger: {
					trigger: document.documentElement,
					start: "top top",
					end: "bottom bottom",
					scrub: true,
				},
			});
		}
	},
);
