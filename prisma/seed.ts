import { Prisma, PrismaClient } from "@prisma/client";
import { TOURS } from "../src/content/tours.data";
import { LOCALES, type TourData } from "../src/content/types";
import { DEFAULT_SETTINGS } from "../src/lib/settings";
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

    for (const locale of LOCALES) {
      const tr = tour.translations[locale];
      const cap = locale[0].toUpperCase() + locale.slice(1);
      const priceDetails = tour[`priceTable${cap}` as keyof TourData] as string[][] | undefined;
      const data = {
        name: tr.name,
        summary: tr.summary,
        description: tr.description.join("\n\n"),
        inclusions: tr.inclusions,
        exclusions: tr.exclusions,
        priceDetails: priceDetails ?? Prisma.JsonNull,
        seoTitle: tr.seoTitle,
        seoDesc: tr.seoDesc,
      };
      await prisma.tourTranslation.upsert({
        where: { tourId_locale: { tourId: record.id, locale } },
        update: data,
        create: { tourId: record.id, locale, ...data },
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
      await prisma.itineraryDay.create({
        data: {
          tourId: record.id,
          day: day.day,
          titleFr: day.titleFr,
          titleEn: day.titleEn,
          bodyFr: day.bodyFr,
          bodyEn: day.bodyEn,
        },
      });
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
      brand: DEFAULT_SETTINGS.brand,
      logoUrl: DEFAULT_SETTINGS.logoUrl,
      phone: DEFAULT_SETTINGS.phone,
      whatsapp: DEFAULT_SETTINGS.whatsapp,
      email: DEFAULT_SETTINGS.email,
      address: DEFAULT_SETTINGS.address,
      hoursFr: DEFAULT_SETTINGS.hoursFr,
      hoursEn: DEFAULT_SETTINGS.hoursEn,
      hoursIt: DEFAULT_SETTINGS.hoursIt,
      hoursEs: DEFAULT_SETTINGS.hoursEs,
      hoursAr: DEFAULT_SETTINGS.hoursAr,
      tripAdvisor: DEFAULT_SETTINGS.tripAdvisor,
      latitude: DEFAULT_SETTINGS.latitude,
      longitude: DEFAULT_SETTINGS.longitude,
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
