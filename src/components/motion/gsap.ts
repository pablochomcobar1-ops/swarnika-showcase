"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, useGSAP);
gsap.defaults({ ease: "expo.out" });

export { gsap, ScrollTrigger, DrawSVGPlugin, SplitText, useGSAP };
