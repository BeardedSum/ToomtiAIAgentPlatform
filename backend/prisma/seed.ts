import { PrismaClient, UserRole, UserStatus, AgentCategory, AgentStatus, PricingModel } from '@prisma/client';
import { hashPassword } from '../src/utils/password';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@toomti.ai' },
    update: {},
    create: {
      email: 'admin@toomti.ai',
      password: await hashPassword('Admin123!'),
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      country: 'NG',
    },
  });
  console.log('✅ Created admin user:', admin.email);

  // Create builder user
  const builder = await prisma.user.upsert({
    where: { email: 'builder@toomti.ai' },
    update: {},
    create: {
      email: 'builder@toomti.ai',
      password: await hashPassword('Builder123!'),
      firstName: 'Agent',
      lastName: 'Builder',
      role: UserRole.BUILDER,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      country: 'NG',
      company: 'Tech Innovations Ltd',
      companySize: '11-50',
      industry: 'Technology',
    },
  });
  console.log('✅ Created builder user:', builder.email);

  // Create client user
  const client = await prisma.user.upsert({
    where: { email: 'client@toomti.ai' },
    update: {},
    create: {
      email: 'client@toomti.ai',
      password: await hashPassword('Client123!'),
      firstName: 'Business',
      lastName: 'Owner',
      role: UserRole.CLIENT,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      country: 'NG',
      company: 'Lagos Retail Store',
      companySize: '1-10',
      industry: 'Retail',
    },
  });
  console.log('✅ Created client user:', client.email);

  // Create sample agents
  const agents = [
    {
      name: 'AgriBot - Crop Advisory',
      slug: 'agribot-crop-advisory',
      description: 'AI agent that provides farming advice based on weather, soil, and crop type',
      longDescription: 'AgriBot is your personal farming assistant. Get real-time advice on planting, fertilizing, and harvesting. Receive SMS alerts for weather changes and market prices.',
      category: AgentCategory.AGRICULTURE,
      tags: ['farming', 'crops', 'weather', 'advisory'],
      configuration: {
        systemPrompt: 'You are an agricultural expert helping farmers in Nigeria...',
        model: 'claude-3-5-sonnet-20240620',
        temperature: 0.7,
      },
      capabilities: ['chat', 'sms', 'voice'],
      languages: ['en', 'ha', 'yo', 'ig'],
      pricingModel: PricingModel.SUBSCRIPTION,
      subscriptionPrice: 500000, // NGN 5,000 per month
      isVerified: true,
      isFeatured: true,
      status: AgentStatus.PUBLISHED,
    },
    {
      name: 'FinanceBot - Loan Assistant',
      slug: 'financebot-loan-assistant',
      description: 'Helps customers apply for loans and check eligibility',
      longDescription: 'FinanceBot streamlines your loan application process. Check eligibility, calculate rates, and submit applications all through a conversational interface.',
      category: AgentCategory.FINANCE,
      tags: ['loans', 'banking', 'finance', 'credit'],
      configuration: {
        systemPrompt: 'You are a financial advisor helping customers with loan applications...',
        model: 'claude-3-5-sonnet-20240620',
        temperature: 0.5,
      },
      capabilities: ['chat', 'whatsapp', 'email'],
      languages: ['en'],
      pricingModel: PricingModel.PAY_PER_USE,
      pricePerUse: 10000, // NGN 100 per interaction
      isVerified: true,
      isFeatured: true,
      status: AgentStatus.PUBLISHED,
    },
    {
      name: 'HealthBot - Appointment Manager',
      slug: 'healthbot-appointment-manager',
      description: 'Manages patient appointments and sends medication reminders',
      longDescription: 'HealthBot takes care of your clinic\'s appointment scheduling. Patients can book, reschedule, or cancel appointments via WhatsApp. Automatic reminders reduce no-shows.',
      category: AgentCategory.HEALTHCARE,
      tags: ['healthcare', 'appointments', 'reminders', 'clinic'],
      configuration: {
        systemPrompt: 'You are a healthcare assistant managing appointments...',
        model: 'claude-3-5-sonnet-20240620',
        temperature: 0.6,
      },
      capabilities: ['chat', 'whatsapp', 'sms'],
      languages: ['en'],
      pricingModel: PricingModel.SUBSCRIPTION,
      subscriptionPrice: 1000000, // NGN 10,000 per month
      isVerified: true,
      status: AgentStatus.PUBLISHED,
    },
    {
      name: 'EduBot - Student Support',
      slug: 'edubot-student-support',
      description: 'Answers student questions and tracks assignments',
      longDescription: 'EduBot supports your students 24/7. Answer common questions, track assignments, and send deadline reminders. Integrates with Google Classroom.',
      category: AgentCategory.EDUCATION,
      tags: ['education', 'students', 'assignments', 'support'],
      configuration: {
        systemPrompt: 'You are an educational assistant helping students...',
        model: 'claude-3-5-sonnet-20240620',
        temperature: 0.7,
      },
      capabilities: ['chat', 'email'],
      languages: ['en'],
      pricingModel: PricingModel.FREE,
      isFeatured: false,
      status: AgentStatus.PUBLISHED,
    },
    {
      name: 'AutoBot - Service Scheduler',
      slug: 'autobot-service-scheduler',
      description: 'Schedules vehicle maintenance and sends service reminders',
      longDescription: 'AutoBot keeps your customers\' vehicles in top shape. Automatic service reminders, easy booking, and maintenance history tracking.',
      category: AgentCategory.AUTOMOTIVE,
      tags: ['automotive', 'maintenance', 'reminders', 'booking'],
      configuration: {
        systemPrompt: 'You are an automotive service assistant...',
        model: 'claude-3-5-sonnet-20240620',
        temperature: 0.6,
      },
      capabilities: ['chat', 'whatsapp', 'sms'],
      languages: ['en'],
      pricingModel: PricingModel.SUBSCRIPTION,
      subscriptionPrice: 750000, // NGN 7,500 per month
      isVerified: true,
      status: AgentStatus.PUBLISHED,
    },
  ];

  for (const agentData of agents) {
    const agent = await prisma.agent.create({
      data: {
        ...agentData,
        creatorId: builder.id,
        publishedAt: new Date(),
      },
    });
    console.log(`✅ Created agent: ${agent.name}`);
  }

  // Create sample reviews
  const allAgents = await prisma.agent.findMany();

  for (const agent of allAgents.slice(0, 3)) {
    await prisma.review.create({
      data: {
        agentId: agent.id,
        userId: client.id,
        rating: 5,
        title: 'Excellent agent!',
        comment: 'This agent has transformed how we interact with our customers. Highly recommended!',
        isVerified: true,
      },
    });
    console.log(`✅ Created review for agent: ${agent.name}`);
  }

  console.log('✨ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
