import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CheckCircle2, Quote, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "../../client/utils";
import { PillArrow, pillButtonClassName } from "./Buttons";
import { ContactSalesModal } from "./ContactSalesModal";
import { SignupModal } from "./SignupModal";
import type {
  BentoDialogData,
  BentoDialogDiscoverItem,
  BentoDialogGraphicImage,
  BentoGraphicLayout,
} from "./BentoDialogContent";

const navyOutlineButtonClassName =
  "group inline-flex items-center gap-2 rounded-full border border-[#00007F]/30 bg-white px-6 py-2.5 text-sm font-semibold text-[#00007F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00007F] hover:text-white hover:shadow-lg";

const boxFrameClassName = "rounded-md border-2 border-black";

const graphicBoxClassName = cn(
  "bg-[#e5edf5] dark:bg-white/[0.06]",
  boxFrameClassName,
);

function DiscoverMediaBox({
  video,
  image,
  large = false,
  imageClassName,
}: {
  video?: BentoDialogDiscoverItem["video"];
  image?: BentoDialogGraphicImage;
  large?: boolean;
  imageClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heightClassName = large ? "h-[32rem]" : "h-64";

  const restToEndFrame = () => {
    const el = videoRef.current;
    if (!el) return;
    const seekToEnd = () => {
      el.currentTime = Math.max(0, el.duration - 0.05);
    };
    if (el.readyState >= 1) seekToEnd();
    else el.addEventListener("loadedmetadata", seekToEnd, { once: true });
  };

  useEffect(() => {
    if (video) restToEndFrame();
  }, [video]);

  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={cn(imageClassName ?? "h-auto w-full", boxFrameClassName)}
      />
    );
  }

  if (!video) {
    return <div className={cn(graphicBoxClassName, heightClassName)} />;
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        boxFrameClassName,
        heightClassName,
      )}
      onMouseEnter={() => {
        const el = videoRef.current;
        if (el) {
          el.currentTime = 0;
          el.play();
        }
      }}
      onMouseLeave={restToEndFrame}
    >
      <video
        ref={videoRef}
        src={video.src}
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

function DiscoverCard({
  item,
  large = false,
  imageClassName,
}: {
  item: BentoDialogDiscoverItem;
  large?: boolean;
  imageClassName?: string;
}) {
  return (
    <a href={item.href} className="group flex flex-col gap-4">
      <DiscoverMediaBox
        video={item.video}
        image={item.image}
        large={large}
        imageClassName={imageClassName}
      />
      <div>
        <p className="text-muted-foreground text-base">{item.description}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-base font-semibold text-[#F47920] transition-colors duration-300 group-hover:text-[#C85C0A]">
          {item.title}
          <PillArrow />
        </span>
      </div>
    </a>
  );
}

function isWideDiscoverItem(item: BentoDialogDiscoverItem) {
  if (item.video) return true;
  if (item.image) return item.image.width / item.image.height >= 1.5;
  return false;
}

function isNarrowDiscoverItem(item: BentoDialogDiscoverItem) {
  if (!item.image) return false;
  return item.image.width / item.image.height < 1;
}

function DiscoverSection({
  items,
  points,
}: {
  items: BentoDialogDiscoverItem[];
  points?: string[];
}) {
  const featured = items.filter(isWideDiscoverItem);
  const narrow = items.filter(
    (item) => !isWideDiscoverItem(item) && isNarrowDiscoverItem(item),
  );
  const rest = items.filter(
    (item) => !isWideDiscoverItem(item) && !isNarrowDiscoverItem(item),
  );

  if (featured.length === 0 && narrow.length === 0) {
    return (
      <div className="mt-7 grid gap-7 sm:grid-cols-3">
        {items.map((item) => (
          <DiscoverCard key={item.title} item={item} />
        ))}
      </div>
    );
  }

  const narrowImageClassName = "h-auto max-h-[30rem] w-auto max-w-full";

  return (
    <div className="mt-7 flex flex-col gap-7">
      {narrow.length > 0 && (
        <div className="flex flex-wrap items-start gap-7">
          {narrow.map((item) => (
            <div key={item.title} className="shrink-0">
              <DiscoverCard item={item} imageClassName={narrowImageClassName} />
            </div>
          ))}
          {points && points.length > 0 && (
            <ul className="flex min-w-[220px] flex-1 flex-col gap-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#F47920]"
                    aria-hidden="true"
                  />
                  <span className="text-foreground text-base">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {featured.map((item) => (
        <DiscoverCard key={item.title} item={item} large />
      ))}
      {rest.length > 0 && (
        <div className="grid gap-7 sm:grid-cols-2">
          {rest.map((item) => (
            <DiscoverCard key={item.title} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function GraphicBox({
  image,
  heightClassName,
}: {
  image?: BentoDialogGraphicImage;
  heightClassName: string;
}) {
  if (image) {
    return (
      <div className="min-w-0">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className={cn("h-auto w-full", boxFrameClassName)}
        />
      </div>
    );
  }
  return <div className={cn(graphicBoxClassName, heightClassName)} />;
}

function GraphicGrid({
  layout,
  image,
  images,
  points,
  link,
}: {
  layout: BentoGraphicLayout;
  image?: BentoDialogGraphicImage;
  images?: BentoDialogGraphicImage[];
  points?: string[];
  link?: { label: string; href: string };
}) {
  if (layout === "image" && image) {
    return (
      <div className="mt-12">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className={cn("h-auto w-full", boxFrameClassName)}
        />
      </div>
    );
  }

  if (layout === "duo") {
    return (
      <div className="mt-12 flex flex-col gap-5">
        <GraphicBox image={images?.[0]} heightClassName="min-h-[440px]" />
        <GraphicBox image={images?.[1]} heightClassName="min-h-[440px]" />
      </div>
    );
  }

  if (layout === "single") {
    const singleImage = images?.[0];
    if (singleImage) {
      return (
        <div className="mt-12 grid gap-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] sm:items-center">
          <div className="max-w-lg">
            <img
              src={singleImage.src}
              alt={singleImage.alt}
              width={singleImage.width}
              height={singleImage.height}
              className={cn("h-auto w-full", boxFrameClassName)}
            />
            {link && (
              <a
                href={link.href}
                className="group mt-5 inline-flex items-center gap-1 text-base font-semibold text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
              >
                {link.label}
                <PillArrow />
              </a>
            )}
          </div>
          {points && points.length > 0 && (
            <ul className="flex flex-col gap-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#F47920]"
                    aria-hidden="true"
                  />
                  <span className="text-foreground text-base">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }
    return (
      <div className="mt-12">
        <GraphicBox image={singleImage} heightClassName="min-h-[480px]" />
      </div>
    );
  }

  if (layout === "trio-row") {
    return (
      <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-3">
        <GraphicBox image={images?.[0]} heightClassName="min-h-[320px]" />
        <GraphicBox image={images?.[1]} heightClassName="min-h-[320px]" />
        <GraphicBox image={images?.[2]} heightClassName="min-h-[320px]" />
      </div>
    );
  }

  return null;
}

export function BentoDialog({
  open,
  onOpenChange,
  content,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  content: BentoDialogData | null;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 overflow-y-auto bg-[#e5edf5]/90 dark:bg-[#0A0E27]/90",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          )}
        >
          <div
            className="pointer-events-none fixed inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute bottom-[-12rem] left-[-12rem] size-[36rem] rounded-full bg-[#00007F] opacity-30 blur-[120px]" />
            <div className="absolute right-[-12rem] bottom-[-12rem] size-[36rem] rounded-full bg-[#F47920] opacity-30 blur-[120px]" />
          </div>

          <div className="relative z-10 flex min-h-full items-start justify-center p-4 pt-16 sm:p-10 sm:pt-24">
            <DialogPrimitive.Content
              className={cn(
                "bg-background relative w-full max-w-[92rem] rounded-2xl shadow-2xl",
                "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
              )}
            >
              {content && (
                <div className="p-12 sm:p-16">
                  <DialogPrimitive.Title className="sr-only">
                    {content.title}
                  </DialogPrimitive.Title>

                  <DialogPrimitive.Close className="border-border text-muted-foreground hover:bg-accent hover:text-foreground absolute top-7 right-7 flex size-9 items-center justify-center rounded-lg border transition-colors duration-200">
                    <X className="size-4" />
                    <span className="sr-only">Close</span>
                  </DialogPrimitive.Close>

                  <div className="grid gap-12 pr-8 sm:grid-cols-[1.4fr_1fr] sm:items-start sm:pr-0">
                    <div>
                      <h2 className="text-foreground max-w-lg text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        {content.title}
                      </h2>
                      <p className="text-muted-foreground mt-4 max-w-md text-lg sm:text-xl">
                        {content.description}
                      </p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <a
                          href={content.primaryCta.href}
                          className={pillButtonClassName("primary")}
                        >
                          {content.primaryCta.label}
                          <PillArrow />
                        </a>
                        <a
                          href={content.secondaryCta.href}
                          className={navyOutlineButtonClassName}
                        >
                          {content.secondaryCta.label}
                        </a>
                      </div>
                    </div>

                    <ul className="flex flex-col gap-4">
                      {content.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            className="mt-0.5 size-5 shrink-0 text-[#F47920]"
                            aria-hidden="true"
                          />
                          <span className="text-foreground text-base">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <GraphicGrid
                    layout={content.graphicLayout}
                    image={content.graphicImage}
                    images={content.graphicImages}
                    points={content.graphicPoints}
                    link={content.graphicLink}
                  />

                  <div className="mt-12 grid gap-10 sm:grid-cols-3">
                    {content.details.map(({ icon: Icon, text }) => (
                      <div key={text} className="group flex flex-col gap-4">
                        <div className="flex size-12 items-center justify-center rounded-xl border border-[#F47920]/25 text-[#F47920] transition-all duration-300 group-hover:scale-110 group-hover:border-[#F47920] group-hover:bg-[#F47920] group-hover:text-white">
                          <Icon
                            className="size-5 transition-transform duration-300 group-hover:rotate-6"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-muted-foreground text-base">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>

                  {content.discover.length > 0 && (
                    <div className="border-border mt-12 border-t pt-9">
                      <span className="text-foreground text-xl font-semibold">
                        More to discover
                      </span>
                      <DiscoverSection
                        items={content.discover}
                        points={content.discoverPoints}
                      />
                    </div>
                  )}

                  <div className="border-border mt-12 border-t pt-9 text-center">
                    <Quote
                      className="mx-auto size-8 text-[#F47920]"
                      aria-hidden="true"
                    />
                    <p className="text-foreground mx-auto mt-4 max-w-2xl text-xl font-medium sm:text-2xl">
                      {content.quote?.text ?? "Add a customer quote here."}
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                      <div className="bg-[#e5edf5] dark:bg-white/[0.06] size-10 rounded-full" />
                      <div className="text-left">
                        <p className="text-foreground text-sm font-semibold">
                          {content.quote?.name ?? "Customer name"}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {content.quote?.title ?? "Title, Company"}
                        </p>
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <SignupModal className={pillButtonClassName("primary")}>
                        Start now
                        <PillArrow />
                      </SignupModal>
                      <ContactSalesModal className={navyOutlineButtonClassName}>
                        Contact sales
                      </ContactSalesModal>
                    </div>
                  </div>
                </div>
              )}
            </DialogPrimitive.Content>
          </div>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
