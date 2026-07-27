// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", detail: "SAA-C03 · Score 790", primary: true },
  { name: "AWS Cloud Practitioner", detail: "Score 880" },
  { name: "Microsoft Certified: Azure AI Fundamentals" },
  { name: "AI Fluency for Educators", detail: "Anthropic" },
];

const engineerProfile = `const engineer = {
  name: 'Ugo Franklin',
  certifications: ['AWS Certified Solutions Architect – Associate (SAA-C03, 790)', 'AWS Cloud Practitioner (880)', 'Microsoft Certified: Azure AI Fundamentals', 'Anthropic AI Fluency for Educators'],
  cloud: ['AWS', 'EC2', 'S3', 'Lambda', 'IAM', 'VPC', 'RDS'],
  infrastructure: ['Docker', 'Linux', 'Terraform', 'CI/CD', 'Nginx'],
  languages: ['Python', 'JavaScript', 'TypeScript', 'Rust'],
  alsoBuilds: ['React', 'NextJS', 'NestJS', 'Solana', 'Anchor'],
  buildsInPublic: 'meremlab.substack.com',
  hireable: function () {
    return this.certifications.length > 0 && this.cloud.length >= 5;
  },
};`;

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      <Image
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is <span className=" text-pink-500">{personalData.name}</span>
            {` , I'm a Professional `}
            <span className=" text-[#16f2b3]">{personalData.designation}</span>.
          </h1>

          <div className="mt-7 w-full max-w-xl rounded-xl border border-amber-400/40 bg-[#10172d]/80 p-4 shadow-lg shadow-amber-950/20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              Credentials
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {certifications.map((certification) => (
                <div
                  key={certification.name}
                  className={`rounded-md border px-3 py-2 text-xs ${
                    certification.primary
                      ? "border-amber-400/70 bg-amber-400/10 text-amber-100"
                      : "border-[#464c6a] bg-[#0d1224] text-[#d3d8e8]"
                  }`}
                >
                  <span className="font-semibold">{certification.name}</span>
                  {certification.detail && (
                    <span className="ml-1 text-[#8b98a5]">· {certification.detail}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="my-8 flex items-center gap-5">
            <Link
              href={personalData.github}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300"
            >
              <BsGithub size={30} />
            </Link>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300"
            >
              <BsLinkedin size={30} />
            </Link>

            <Link
              href={personalData.twitter}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300"
            >
              <FaTwitterSquare size={30} />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] no-underline transition-all duration-200 ease-out  md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <Link
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
              role="button"
              target="_blank"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </Link>
          </div>
        </div>
        <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37]">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-200"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-6 text-[#d3d8e8] md:text-sm">
              <code>{engineerProfile}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
