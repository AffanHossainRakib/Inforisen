import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { BLOG_POSTS, BLOGS_SECTION } from "../_config/blogs";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma Our Blogs 1:11705. */
export function BlogCards() {
  return (
    <section id="blogs" className="relative overflow-hidden">
      <div className="container-x py-24 lg:pt-1.5 lg:pb-0">
        <SectionHeading
          eyebrow={BLOGS_SECTION.eyebrow}
          title={
            <>
              {BLOGS_SECTION.titleBefore}{" "}
              <span className="text-primary-light">{BLOGS_SECTION.titleAccent}</span>
            </>
          }
          description={BLOGS_SECTION.description}
        />

        <Reveal delayMs={100}>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <li key={post.title}>
                <article className="group h-full">
                  <div className="relative overflow-hidden rounded-2xl">
                    <Image
                      src={post.imageSrc}
                      alt=""
                      width={892}
                      height={680}
                      sizes="(max-width: 1024px) 100vw, 446px"
                      className="h-85 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-4 bottom-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-black">
                      {post.category}
                    </span>
                  </div>
                  <p className="mt-5 text-xs font-medium text-primary-light">{post.date}</p>
                  <h3 className="mt-2.5 text-xl leading-7.5 font-semibold text-foreground transition group-hover:text-primary-light">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-5.25 text-foreground/70">{post.excerpt}</p>
                  <a
                    href="#blogs"
                    className="mt-4 inline-flex items-center gap-1.5 font-semibold text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Read More <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-14 text-center">
            <Button href={BLOGS_SECTION.cta.href}>
              {BLOGS_SECTION.cta.label} <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
