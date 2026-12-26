import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { TOURS } from "../src/content/tours.data";
import { SITE } from "../src/lib/site";
import { REDIRECTS } from "../src/lib/redirects";

const prisma = new PrismaClient();

async function main() {
  for (const [index, tour] of TOURS.entries()) {
    const record = await prisma.tour.upsert({
      where: { slug: tour.slug },
      update: {
        type: tour.type,
        durationDays: tour.durationDays,
        minPrice: tour.minPrice,
        currency: tour.currency,
        priceBasis: tour.priceBasis,
        departurePoint: tour.departurePointFr,
        cancellationTerms: tour.cancellationTermsFr,
        sortOrder: index,
      },
      create: {
        slug: tour.slug,
        type: tour.type,
        durationDays: tour.durationDays,
        minPrice: tour.minPrice,
        currency: tour.currency,
        priceBasis: tour.priceBasis,
        departurePoint: tour.departurePointFr,
        cancellationTerms: tour.cancellationTermsFr,
        sortOrder: index,
      },
    });

    for (const locale of ["fr", "en"] as const) {
      const tr = tour.translations[locale];
      await prisma.tourTranslation.upsert({
        where: { tourId_locale: { tourId: record.id, locale } },
        update: {
          name: tr.name,
          summary: tr.summary,
          description: tr.description.join("\n\n"),
          inclusions: tr.inclusions,
          exclusions: tr.exclusions,
          priceDetails: (locale === "fr" ? tour.priceTableFr : tour.priceTableEn) ?? null,
          seoTitle: tr.seoTitle,
          seoDesc: tr.seoDesc,
        },
        create: {
          tourId: record.id,
          locale,
          name: tr.name,
          summary: tr.summary,
          description: tr.description.join("\n\n"),
          inclusions: tr.inclusions,
          exclusions: tr.exclusions,
          priceDetails: (locale === "fr" ? tour.priceTableFr : tour.priceTableEn) ?? null,
          seoTitle: tr.seoTitle,
          seoDesc: tr.seoDesc,
        },
      });
    }

    await prisma.tourImage.deleteMany({ where: { tourId: record.id } });
    for (const [i, image] of tour.images.entries()) {
      await prisma.tourImage.create({
        data: {
          tourId: record.id,
          filename: image.filename,
          altFr: image.altFr,
          altEn: image.altEn,
          sortOrder: i,
          isPrimary: image.isPrimary,
        },
      });
    }

    await prisma.itineraryDay.deleteMany({ where: { tourId: record.id } });
    for (const day of tour.itinerary) {
      await prisma.itineraryDay.create({ data: { tourId: record.id, ...day } });
    }

    await prisma.faq.deleteMany({ where: { tourId: record.id } });
    for (const [i, faq] of tour.translations.fr.faqs.entries()) {
      const en = tour.translations.en.faqs[i];
      await prisma.faq.create({
        data: {
          tourId: record.id,
          questionFr: faq.q,
          answerFr: faq.a,
          questionEn: en?.q ?? faq.q,
          answerEn: en?.a ?? faq.a,
          sortOrder: i,
        },
      });
    }
  }

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brand: SITE.brand,
      phone: SITE.phone,
      whatsapp: SITE.whatsappBase,
      email: SITE.email,
      address: SITE.address,
      hoursFr: SITE.hoursFr,
      hoursEn: SITE.hoursEn,
      tripAdvisor: SITE.tripAdvisor,
      latitude: SITE.latitude,
      longitude: SITE.longitude,
    },
  });

  for (const [fromPath, toPath] of Object.entries(REDIRECTS)) {
    await prisma.redirect.upsert({
      where: { fromPath },
      update: { toPath, status: 301 },
      create: { fromPath, toPath, status: 301 },
    });
  }

  // Reviews are intentionally NOT seeded: only owner-verified, sourced reviews may be published.
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH) {
    await prisma.adminUser.upsert({
      where: { email: process.env.ADMIN_EMAIL },
      update: { passwordHash: process.env.ADMIN_PASSWORD_HASH },
      create: { email: process.env.ADMIN_EMAIL, passwordHash: process.env.ADMIN_PASSWORD_HASH },
    });
  }

  console.log("Seeded", TOURS.length, "tours and", Object.keys(REDIRECTS).length, "redirects.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
