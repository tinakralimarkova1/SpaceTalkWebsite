"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import { archiveSeasons, fall2026Talks } from "../data";
import { YearNavigation } from "../components/YearNavigation";
import archiveAbstracts from "../../content/archive-abstracts.json";
import archiveImages from "../../content/archive-images.json";
import { ArchiveTalkDisclosure } from "./ArchiveTalkDisclosure";

const seasonNumberBySlug: Record<string, string> = {
  "spring-2021": "Season I",
  "fall-2021": "Season II",
  "spring-2022": "Season III",
  "fall-2022": "Season IV",
  "spring-2023": "Season V",
  "fall-2023": "Season VI",
  "spring-2024": "Season VII",
  "fall-2024": "Season VIII",
  "spring-2025": "Season IX",
  "fall-2025": "Season X",
  "spring-2026": "Season XI",
  "fall-2026": "Season XII",
};

const allArchiveSeasons: typeof archiveSeasons = [
  { season: "Fall 2026", slug: "fall-2026", talks: fall2026Talks },
  ...archiveSeasons,
];

const abstractsBySeason = archiveAbstracts as unknown as Record<string, Record<string, string>>;
const imagesBySeason = archiveImages as unknown as Record<
  string,
  Record<string, { alt: string; path: string; source: string }>
>;

type ArchiveTalkRecord = (typeof archiveSeasons)[number]["talks"][number];

function participantLabel(participant: { affiliation?: string; name: string }) {
  return participant.affiliation
    ? `${participant.name} (${participant.affiliation})`
    : participant.name;
}

function archiveSpeakerLine(talk: ArchiveTalkRecord) {
  if (talk.speakers?.length) return talk.speakers.map(participantLabel).join(", ");
  if (talk.speaker) {
    return talk.affiliation ? `${talk.speaker} (${talk.affiliation})` : talk.speaker;
  }
  if (talk.presentations?.length) return talk.presentations.map(participantLabel).join(", ");
  if (talk.participants?.length) return talk.participants.map(participantLabel).join(", ");
  return null;
}

function archiveDate(date: string) {
  const weekdaySeparator = date.indexOf(",");
  return weekdaySeparator === -1 ? date : date.slice(weekdaySeparator + 1).trim();
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function archiveStartTime(talk: ArchiveTalkRecord) {
  const [day, month, year] = archiveDate(talk.date).split(" ");
  const [hour, minute = "0"] = talk.time.split("–")[0].split(":");
  // Use the advertised local start time to order sessions on the same day.
  return Date.UTC(Number(year), months.indexOf(month), Number(day), Number(hour), Number(minute));
}

function archiveAbstract(slug: string, talk: ArchiveTalkRecord) {
  return abstractsBySeason[slug]?.[talk.title] ?? talk.description;
}

const orderedSeasons = allArchiveSeasons.map((season) => ({
  ...season,
  talks: [...season.talks].sort((first, second) => archiveStartTime(second) - archiveStartTime(first)),
}));

export default function ArchiveContent() {
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const search = query.trim().toLocaleLowerCase();
  const searchesForSeasonNumber = /^season [ivxlcdm]+$/.test(search);
  const seasons = orderedSeasons.map((season) => ({
    ...season,
    matchingTalks: season.talks.filter((talk) => {
      if (!search) return true;
      if (searchesForSeasonNumber) return seasonNumberBySlug[season.slug]?.toLowerCase() === search;

      const searchableText = [
        season.season,
        seasonNumberBySlug[season.slug],
        talk.title,
        talk.speaker,
        talk.affiliation,
        talk.date,
        talk.comment,
        talk.chair,
        talk.discussant,
        ...(talk.speakers ?? []).map(participantLabel),
        ...(talk.participants ?? []).map(participantLabel),
        ...(talk.presentations ?? []).map((presentation) =>
          `${presentation.title} ${participantLabel(presentation)}`),
        archiveAbstract(season.slug, talk),
      ].filter(Boolean).join(" ").toLocaleLowerCase();
      return searchableText.includes(search);
    }),
  })).filter((season) => !search || season.matchingTalks.length > 0);
  const firstSeasonByYear = new Map<string, string>();
  for (const season of seasons) {
    const year = season.slug.split("-")[1];
    if (!firstSeasonByYear.has(year)) firstSeasonByYear.set(year, season.slug);
  }
  const years = [...firstSeasonByYear].map(([year, slug]) => ({ year, href: `#${slug}` }));

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="subpage-hero">
        <p className="eyebrow">NYU Space Talks</p>
        <h1>Archive</h1>

        <div className="archive-search" role="search" aria-label="Search archive">
          <svg className="archive-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            id="archive-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by speakers, titles, key words, or dates..."
            aria-label="Search talks"
            aria-controls="archive-results"
            ref={searchRef}
          />
          {query && (
            <button
              type="button"
              className="archive-search-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
            >
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
      </section>

      {years.length > 0 ? <YearNavigation label="Archive years" years={years} /> : null}

      <section className="section archive-index" id="archive-results" aria-label="Archive talks">
        {seasons.length === 0 ? <p className="archive-empty">No talks match your search. Try another word or clear the search to see all talks.</p> : null}
        {seasons.map((season) => (
          <article className="archive-season" id={season.slug} key={season.slug}>
            <div className="archive-season-heading">
              <h2>{season.season}</h2>
              {seasonNumberBySlug[season.slug] ? (
                <p className="archive-season-number">
                  {seasonNumberBySlug[season.slug]}
                </p>
              ) : null}
            </div>

            {season.talks.length > 0 ? (
              <div className="archive-talk-list">
                {season.matchingTalks.map((talk) => {
                  const abstract = archiveAbstract(season.slug, talk);
                  const sourceImage = imagesBySeason[season.slug]?.[talk.title];
                  const imagePath = sourceImage?.path ?? talk.image;
                  const imageAlt = sourceImage?.alt ?? talk.imageAlt ?? "";
                  const speakerLine = archiveSpeakerLine(talk);

                  return (
                    <ArchiveTalkDisclosure
                      key={talk.title}
                      summary={(
                        <>
                        <span className="talk-date">
                          <span>{archiveDate(talk.date)}</span>
                        </span>
                        <span className="archive-talk-heading">
                          <span className="archive-talk-title">
                            {talk.number ? `${talk.number}. ` : ""}{talk.title}
                          </span>
                          {speakerLine ? (
                            <span className="archive-talk-speaker">{speakerLine}</span>
                          ) : null}
                          {talk.comment ? (
                            <span className="archive-talk-comment">{talk.comment}</span>
                          ) : null}
                        </span>
                        </>
                      )}
                    >
                      <div className={`archive-talk-details ${imagePath ? "archive-talk-details-with-image" : ""}`}>
                        {imagePath ? (
                          <figure className="archive-talk-image archive-talk-image-source">
                            <Image
                              alt={imageAlt}
                              height={900}
                              sizes="(max-width: 820px) calc(100vw - 84px), 30vw"
                              src={imagePath}
                              width={1200}
                            />
                          </figure>
                        ) : null}
                        <div className="archive-talk-copy">
                          {talk.context ? <p>{talk.context}</p> : null}
                          {talk.chair ? <p>Chair: {talk.chair}</p> : null}
                          {abstract ? (
                            <div className="archive-talk-abstract">
                              <h3>Abstract</h3>
                              {abstract.split("\n\n").map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                              ))}
                            </div>
                          ) : null}
                          {talk.presentations ? (
                            <ul className="archive-presentations">
                              {talk.presentations.map((presentation) => (
                                <li key={presentation.title}>
                                  <h4>{presentation.title}</h4>
                                  <p className="speaker">
                                    {presentation.name}{presentation.affiliation ? <span> ({presentation.affiliation})</span> : null}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {talk.participants ? (
                            <ul className="archive-participants" aria-label="Participants">
                              {talk.participants.map((participant) => (
                                <li key={participant.name}>
                                  <strong>{participant.name}</strong>{participant.affiliation ? ` (${participant.affiliation})` : ""}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {talk.discussant ? <p>Discussant: {talk.discussant}</p> : null}
                        </div>
                      </div>
                    </ArchiveTalkDisclosure>
                  );
                })}
              </div>
            ) : (
              <p className="archive-empty">{season.season}</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
