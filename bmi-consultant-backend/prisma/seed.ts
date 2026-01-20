import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const categories = await prisma.bmiCategory.createMany({
    data: [
      { label: 'Kurus', minBmi: 0, maxBmi: 18.4 },
      { label: 'Ideal', minBmi: 18.5, maxBmi: 24.9 },
      { label: 'Gemuk', minBmi: 25, maxBmi: 29.9 },
      { label: 'Obesitas', minBmi: 30, maxBmi: 100 },
    ],
  });

  const allCategories = await prisma.bmiCategory.findMany();

  for (const cat of allCategories) {
    await prisma.recommendation.create({
      data: {
        categoryId: cat.id,
        title: `Rekomendasi BMI ${cat.label}`,
        content: getRecommendationContent(cat.label),
        language: 'id',
      },
    });
  }

  console.log('✅ Seed BMI category & recommendation selesai');
}

function getRecommendationContent(label: string) {
  switch (label) {
    case 'Kurus':
      return 'Tingkatkan asupan nutrisi dan konsultasi dengan tenaga medis.';
    case 'Ideal':
      return 'Pertahankan pola hidup sehat dan rutin berolahraga.';
    case 'Gemuk':
      return 'Mulai atur pola makan dan tingkatkan aktivitas fisik.';
    case 'Obesitas':
      return 'Disarankan konsultasi dengan dokter atau ahli gizi.';
    default:
      return '';
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
