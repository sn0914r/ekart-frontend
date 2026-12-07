import styled from "@emotion/styled";
import { useBackNavigation } from "@shared/hooks/useBackNavigation";
import { ROUTES } from "@constants/routes";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  ShoppingBag,
  RefreshCw,
  Code,
  Database,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import Button from "@shared/components/Button";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0 4rem;
    min-height: 90vh;
    min-height: 90dvh;
    background-color: var(--bg-primary);
    opacity: 0;
    animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;

    @media (max-width: 991px) {
      padding: 1.5rem 0 2rem;
    }

    @keyframes fadeIn {
      to {
        opacity: 1;
      }
    }
  `,
  BackLink: styled.button`
    background: none;
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
    cursor: pointer;
    padding: 0.5rem 0;
    margin-bottom: 2rem;
    transition: all 0.3s ease;
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 1px;
      background-color: var(--color-black);
      transition: width 0.3s ease;
    }

    &:hover {
      transform: translateX(-4px);
      &::after {
        width: 100%;
      }
    }
  `,
  HeroSection: styled.div`
    text-align: center;
    margin-bottom: 4rem;
    border-bottom: var(--border-fine);
    padding-bottom: 3.5rem;
  `,
  SuperTitle: styled.span`
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
    opacity: 0.5;
    display: block;
    margin-bottom: 0.5rem;
  `,
  MainTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: clamp(2.5rem, 5vw, 4rem);
    line-height: 1.1;
    color: var(--text-primary);
    margin-bottom: 1.5rem;
  `,
  Tagline: styled.div`
    font-family: var(--font-sans);
    font-size: 1.1rem;
    color: var(--text-secondary);
    opacity: 0.75;
    max-width: 660px;
    margin: 0 auto;
    line-height: 1.7;

    p {
      margin-bottom: 1rem;
      &:last-child {
        margin-bottom: 0;
      }
    }
  `,
  Section: styled.section`
    margin-bottom: 5rem;
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 2rem;
    color: var(--text-primary);
    margin-bottom: 2.5rem;
    position: relative;
  `,
  HighlightGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
  `,
  HighlightCard: styled.div`
    background-color: var(--color-subtle-bg);
    border: var(--border-fine);
    padding: 2.5rem;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
    height: 100%;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px var(--color-shadow-soft);
      border-color: var(--color-black);
    }
  `,
  IconWrapper: styled.div`
    color: var(--text-primary);
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    background-color: var(--bg-primary);
    border: var(--border-fine);
  `,
  CardTitle: styled.h3`
    font-family: var(--font-serif);
    font-size: 1.35rem;
    color: var(--text-primary);
    margin-bottom: 1rem;
  `,
  HighlightList: styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  `,
  HighlightItem: styled.li`
    font-family: var(--font-sans);
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--text-secondary);
    padding-left: 1.25rem;
    position: relative;

    &::before {
      content: "—";
      position: absolute;
      left: 0;
      color: var(--color-muted);
    }
  `,
  SpecsGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  `,
  SpecsCard: styled.div`
    border: var(--border-fine);
    border-top: var(--border-dark);
    padding: 2rem;
    background-color: var(--bg-primary);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 5px 15px var(--color-shadow-soft);
    }
  `,
  SpecsCardHeader: styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--color-divider);
    padding-bottom: 0.75rem;
  `,
  SpecsCardTitle: styled.h4`
    font-family: var(--font-serif);
    font-size: 1.25rem;
    color: var(--text-primary);
    margin: 0;
  `,
  SpecsList: styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  `,
  SpecsItem: styled.li`
    font-family: var(--font-sans);
    font-size: 0.9rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &::before {
      content: "•";
      color: var(--color-muted);
    }
  `,
  RepoGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
  `,
  RepoCard: styled.div`
    background-color: var(--bg-primary);
    border: var(--border-fine);
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 280px;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      background-color: var(--color-subtle-bg);
      transform: translateY(-5px);
      box-shadow: 0 10px 25px var(--color-shadow-soft);
    }
  `,
  RepoHeader: styled.div`
    margin-bottom: 1.5rem;
  `,
  RepoMeta: styled.span`
    font-family: var(--font-sans);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
    opacity: 0.5;
    display: block;
    margin-bottom: 0.5rem;
  `,
  RepoName: styled.h3`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    color: var(--text-primary);
    margin: 0 0 1rem 0;
  `,
  RepoDesc: styled.p`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--text-secondary);
    margin: 0;
  `,
  RepoFooter: styled.div`
    margin-top: 1.5rem;
  `,
  InlineIcon: styled.span`
    display: inline-flex;
    align-items: center;
    margin-left: 0.375rem;
  `,
  VisionBlock: styled.div`
    background-color: var(--color-subtle-bg);
    border: var(--border-fine);
    padding: 2.25rem 3rem;
    text-align: center;
  `,
  VisionList: styled.ul`
    list-style: none;
    padding: 0;
    margin: 0 auto;
    max-width: 600px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    text-align: left;
  `,
  VisionItem: styled.li`
    font-family: var(--font-serif);
    font-size: 1.25rem;
    line-height: 1.35;
    color: var(--text-primary);
    position: relative;
    padding-left: 1.75rem;

    &::before {
      content: "—";
      position: absolute;
      left: 0;
      color: var(--text-primary);
      opacity: 0.5;
    }
  `,
};

const AboutPage = () => {
  const goBack = useBackNavigation(ROUTES.HOME);

  const highlights = [
    {
      icon: <CreditCard size={22} />,
      title: "Secure Payment Architecture",
      items: [
        "Backend-calculated checkout pricing",
        "Razorpay order creation on the server",
        "Payment signature verification before database persistence",
        "Secure order lifecycle handling",
      ],
    },
    {
      icon: <Lock size={22} />,
      title: "Authentication & Session Flow",
      items: [
        "JWT access and refresh token architecture",
        "Secure cookie-based session handling",
        "Automatic token refresh workflows",
        "Protected route and admin access systems",
      ],
    },
    {
      icon: <ShoppingBag size={22} />,
      title: "Inventory & Cart Management",
      items: [
        "Database-synced cart validation",
        "Stock-aware checkout protection",
        "Persistent wishlist and cart state",
        "Dynamic product filtering and search systems",
      ],
    },
    {
      icon: <RefreshCw size={22} />,
      title: "Scalable Frontend State",
      items: [
        "Centralized API request layer",
        "Server-state caching and synchronization",
        "Global state management architecture",
        "Standardized API error normalization",
      ],
    },
  ];

  const architecture = [
    {
      icon: <Code size={18} />,
      title: "Frontend",
      items: [
        "React.js frontend architecture",
        "Zustand state management",
        "TanStack Query server-state synchronization",
        "Modular component architecture",
      ],
    },
    {
      icon: <Database size={18} />,
      title: "Backend",
      items: [
        "Node.js + Express",
        "REST API architecture",
        "JWT authentication flows",
        "Razorpay payment integration",
        "Database-driven business logic",
      ],
    },
    {
      icon: <ShieldCheck size={18} />,
      title: "Security & Validation",
      items: [
        "Role-based access control",
        "Protected admin routes",
        "Request payload validation",
        "Secure checkout verification systems",
      ],
    },
  ];

  const repos = [
    {
      meta: "Storefront UI",
      name: "eKart Frontend",
      desc: "Responsive ecommerce storefront with authentication, cart systems, product discovery, and checkout flows.",
      link: "https://github.com/sn0914r/ekart-frontend",
      id: "repo-frontend-link",
    },
    {
      meta: "BACKEND API",
      name: "eKart Backend",
      desc: "REST API handling JWT authentication, Razorpay payment verification, inventory validation, and order processing.",
      link: "https://github.com/sn0914r/ekart-backend",
      id: "repo-backend-link",
    },
    {
      meta: "Admin Panel",
      name: "eKart Admin Panel",
      desc: "Administrative dashboard for product management, order monitoring, inventory control, and protected operations.",
      link: "https://github.com/sn0914r/ekart-admin-dashboard",
      id: "repo-admin-link",
    },
  ];

  return (
    <S.PageWrapper>
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 offset-lg-1">
            <S.BackLink id="about-back-link" onClick={goBack}>
              <ArrowLeft size={14} /> Back
            </S.BackLink>

            <S.HeroSection>
              <S.SuperTitle>Production-Style E-Commerce Platform</S.SuperTitle>
              <S.MainTitle>About eKart</S.MainTitle>
              <S.Tagline>
                <p>
                  eKart is a ecommerce platform focused on secure payment
                  architecture, JWT-based session management, inventory-aware
                  cart systems, and scalable frontend/backend separation.
                </p>
                <p>
                  Built to simulate real-world commerce workflows including
                  authentication, checkout verification, protected admin
                  operations, and persistent user state management.
                </p>
              </S.Tagline>
            </S.HeroSection>

            <S.Section>
              <S.SectionTitle>Engineering Highlights</S.SectionTitle>
              <S.HighlightGrid>
                {highlights.map((highlight, idx) => (
                  <S.HighlightCard key={idx}>
                    <S.IconWrapper>{highlight.icon}</S.IconWrapper>
                    <S.CardTitle>{highlight.title}</S.CardTitle>
                    <S.HighlightList>
                      {highlight.items.map((item, itemIdx) => (
                        <S.HighlightItem key={itemIdx}>{item}</S.HighlightItem>
                      ))}
                    </S.HighlightList>
                  </S.HighlightCard>
                ))}
              </S.HighlightGrid>
            </S.Section>

            <S.Section>
              <S.SectionTitle>System Architecture</S.SectionTitle>
              <S.SpecsGrid>
                {architecture.map((arch, idx) => (
                  <S.SpecsCard key={idx}>
                    <S.SpecsCardHeader>
                      {arch.icon}
                      <S.SpecsCardTitle>{arch.title}</S.SpecsCardTitle>
                    </S.SpecsCardHeader>
                    <S.SpecsList>
                      {arch.items.map((item, itemIdx) => (
                        <S.SpecsItem key={itemIdx}>{item}</S.SpecsItem>
                      ))}
                    </S.SpecsList>
                  </S.SpecsCard>
                ))}
              </S.SpecsGrid>
            </S.Section>

            <S.Section>
              <S.SectionTitle>Codebases</S.SectionTitle>
              <S.RepoGrid>
                {repos.map((repo, idx) => (
                  <S.RepoCard key={idx}>
                    <S.RepoHeader>
                      <S.RepoMeta>{repo.meta}</S.RepoMeta>
                      <S.RepoName>{repo.name}</S.RepoName>
                      <S.RepoDesc>{repo.desc}</S.RepoDesc>
                    </S.RepoHeader>
                    <S.RepoFooter>
                      <Button
                        id={repo.id}
                        as="a"
                        href={repo.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Repository{" "}
                        <S.InlineIcon>
                          <ExternalLink size={12} />
                        </S.InlineIcon>
                      </Button>
                    </S.RepoFooter>
                  </S.RepoCard>
                ))}
              </S.RepoGrid>
            </S.Section>

            <S.Section>
              <S.SectionTitle>Engineering Focus</S.SectionTitle>
              <S.VisionBlock>
                <S.VisionList>
                  <S.VisionItem>
                    Secure checkout and payment validation
                  </S.VisionItem>
                  <S.VisionItem>
                    JWT session flows and protected admin systems
                  </S.VisionItem>
                  <S.VisionItem>
                    Reliable cart, inventory, and order handling
                  </S.VisionItem>
                  <S.VisionItem>
                    Clean frontend/backend separation for scalability
                  </S.VisionItem>
                </S.VisionList>
              </S.VisionBlock>
            </S.Section>
          </div>
        </div>
      </div>
    </S.PageWrapper>
  );
};

export default AboutPage;
