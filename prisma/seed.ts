// prisma/seed.ts
// run in cmd prompt -> npx prisma db seed
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Create a sample user first
  const hashedPassword = await bcrypt.hash("password123", 10);

  const user = await prisma.user.upsert({
    where: { email: "agent@example.com" },
    update: {},
    create: {
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "John Agent",
      email: "agent@example.com",
      password: hashedPassword,
      role: "user",
    },
  });

  console.log("👤 Created user:", user.email);

  // Create buyers data
  const buyers = [
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      fullName: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "9876543210",
      city: "Chandigarh",
      propertyType: "Apartment",
      bhk: "Two",
      purpose: "Buy",
      budgetMin: 2500000,
      budgetMax: 3500000,
      timeline: "ZeroToThreeMonths",
      source: "Website",
      status: "New",
      notes: "Looking for 2BHK in Sector 34-35. Prefers modern amenities.",
      tags: ["urgent", "first-time-buyer"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440002",
      fullName: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "9876543211",
      city: "Mohali",
      propertyType: "Villa",
      bhk: "Three",
      purpose: "Buy",
      budgetMin: 5000000,
      budgetMax: 7500000,
      timeline: "ThreeToSixMonths",
      source: "Referral",
      status: "Contacted",
      notes:
        "Interested in independent villa with parking. Budget flexible for right property.",
      tags: ["premium", "referral"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440003",
      fullName: "Amit Singh",
      email: "amit.singh@email.com",
      phone: "9876543212",
      city: "Zirakpur",
      propertyType: "Apartment",
      bhk: "One",
      purpose: "Rent",
      budgetMin: 15000,
      budgetMax: 25000,
      timeline: "ZeroToThreeMonths",
      source: "WalkIn",
      status: "Qualified",
      notes:
        "Young professional, needs furnished 1BHK near IT park. Immediate requirement.",
      tags: ["urgent", "furnished"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440004",
      fullName: "Sunita Gupta",
      email: "sunita.gupta@email.com",
      phone: "9876543213",
      city: "Panchkula",
      propertyType: "Plot",
      bhk: null,
      purpose: "Buy",
      budgetMin: 1500000,
      budgetMax: 2500000,
      timeline: "MoreThanSixMonths",
      source: "Call",
      status: "Visited",
      notes:
        "Looking for residential plot in Sectors 12-15. Planning to construct in next 2 years.",
      tags: ["investment", "construction"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440005",
      fullName: "Vikram Mehta",
      email: "vikram.mehta@email.com",
      phone: "9876543214",
      city: "Chandigarh",
      propertyType: "Office",
      bhk: null,
      purpose: "Rent",
      budgetMin: 50000,
      budgetMax: 80000,
      timeline: "ThreeToSixMonths",
      source: "Website",
      status: "Negotiation",
      notes:
        "Expanding business, needs 1500-2000 sq ft office space in commercial area.",
      tags: ["commercial", "business"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440006",
      fullName: "Neha Patel",
      email: null,
      phone: "9876543215",
      city: "Mohali",
      propertyType: "Apartment",
      bhk: "Studio",
      purpose: "Rent",
      budgetMin: 12000,
      budgetMax: 18000,
      timeline: "ZeroToThreeMonths",
      source: "Other",
      status: "New",
      notes: "Student looking for affordable studio apartment near university.",
      tags: ["student", "budget"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440007",
      fullName: "Rohit Jain",
      email: "rohit.jain@email.com",
      phone: "9876543216",
      city: "Other",
      propertyType: "Retail",
      bhk: null,
      purpose: "Buy",
      budgetMin: 2000000,
      budgetMax: 4000000,
      timeline: "Exploring",
      source: "Referral",
      status: "Contacted",
      notes:
        "Looking to buy retail space for restaurant. Prefers ground floor with good footfall.",
      tags: ["restaurant", "ground-floor"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440008",
      fullName: "Kavita Agarwal",
      email: "kavita.agarwal@email.com",
      phone: "9876543217",
      city: "Chandigarh",
      propertyType: "Apartment",
      bhk: "Four",
      purpose: "Buy",
      budgetMin: 4500000,
      budgetMax: 6000000,
      timeline: "ThreeToSixMonths",
      source: "Website",
      status: "Converted",
      notes:
        "Family of 5, needed spacious 4BHK. Successfully purchased in Sector 22.",
      tags: ["family", "spacious", "converted"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440009",
      fullName: "Manish Sharma",
      email: "manish.sharma@email.com",
      phone: "9876543218",
      city: "Zirakpur",
      propertyType: "Villa",
      bhk: "Three",
      purpose: "Rent",
      budgetMin: 35000,
      budgetMax: 50000,
      timeline: "MoreThanSixMonths",
      source: "Call",
      status: "Dropped",
      notes:
        "Was looking for luxury villa but decided to postpone due to budget constraints.",
      tags: ["luxury", "postponed"],
      ownerId: user.id,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440010",
      fullName: "Anita Chopra",
      email: "anita.chopra@email.com",
      phone: "9876543219",
      city: "Panchkula",
      propertyType: "Apartment",
      bhk: "Two",
      purpose: "Buy",
      budgetMin: 3000000,
      budgetMax: 4200000,
      timeline: "ZeroToThreeMonths",
      source: "Referral",
      status: "Visited",
      notes:
        "Senior citizen, looking for ground floor apartment with lift access. Safety important.",
      tags: ["senior", "ground-floor", "safety"],
      ownerId: user.id,
    },
  ];

  // Create buyers
  for (const buyerData of buyers) {
    const buyer = await prisma.buyer.upsert({
      where: { id: buyerData.id },
      update: {},
      create: buyerData as any, // Cast to avoid TypeScript enum issues
    });
    console.log(`🏠 Created buyer: ${buyer.fullName}`);
  }

  // Create some buyer history entries
  const historyEntries = [
    {
      id: "650e8400-e29b-41d4-a716-446655440001",
      buyerId: "550e8400-e29b-41d4-a716-446655440002",
      changedBy: user.id,
      diff: {
        status: { old: "New", new: "Contacted" },
        action: "status_updated",
      },
    },
    {
      id: "650e8400-e29b-41d4-a716-446655440002",
      buyerId: "550e8400-e29b-41d4-a716-446655440003",
      changedBy: user.id,
      diff: {
        status: { old: "Contacted", new: "Qualified" },
        action: "status_updated",
      },
    },
    {
      id: "650e8400-e29b-41d4-a716-446655440003",
      buyerId: "550e8400-e29b-41d4-a716-446655440005",
      changedBy: user.id,
      diff: {
        budgetMax: { old: 75000, new: 80000 },
        status: { old: "Visited", new: "Negotiation" },
        action: "updated",
      },
    },
  ];

  // Create history entries
  for (const historyData of historyEntries) {
    const history = await prisma.buyerHistory.upsert({
      where: { id: historyData.id },
      update: {},
      create: historyData,
    });
    console.log(`📝 Created history entry: ${history.id}`);
  }

  console.log("✅ Seed completed successfully!");
  console.log("📊 Summary:");
  console.log(`- Created 1 user`);
  console.log(`- Created ${buyers.length} buyers`);
  console.log(`- Created ${historyEntries.length} history entries`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });

// Export for potential reuse
export default main;
