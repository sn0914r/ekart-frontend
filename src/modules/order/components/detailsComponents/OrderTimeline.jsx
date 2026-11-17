import { useMemo } from "react";
import styled from "@emotion/styled";
import {
  Clock,
  Check,
  Circle,
  CircleDot,
  XCircle,
  MinusCircle,
} from "lucide-react";
import { transformTimeline } from "../../utils/transformTimeline";

const S = {
  ContentCard: styled.div`
    background: var(--color-subtle-bg, #f9f9f9);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 4px;
    padding: 2rem;
    margin-bottom: 2rem;
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border-light, #eee);
    padding-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;

    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  `,
  TitleGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1;
    min-width: 200px;
  `,
  TitleIcon: styled.span`
    color: var(--text-primary);
    display: flex;
  `,
  TimelineContainer: styled.div`
    position: relative;
    margin-top: 1.5rem;

    &::before {
      content: "";
      position: absolute;
      top: 8px;
      bottom: 8px;
      left: 11px;
      width: 2px;
      background-color: var(--color-border);
      opacity: 0.4;
    }
  `,
  TimelineItem: styled.div`
    position: relative;
    padding-left: 2.5rem;
    margin-bottom: 2.25rem;

    &:last-child {
      margin-bottom: 0;
    }
  `,
  IconContainer: styled.div`
    position: absolute;
    left: 0;
    top: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: ${(props) =>
      props.$error || props.$cancelled
        ? "var(--bg-white)"
        : props.$completed
        ? "var(--color-success-bg)"
        : "var(--bg-primary)"};
    border: 2px solid
      ${(props) =>
        props.$error
          ? "var(--color-error)"
          : props.$cancelled
          ? "var(--color-muted)"
          : props.$completed
          ? "var(--color-success)"
          : props.$active
          ? "var(--text-primary)"
          : "var(--color-border)"};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${(props) =>
      props.$error
        ? "var(--color-error)"
        : props.$cancelled
        ? "var(--text-secondary)"
        : props.$completed
        ? "var(--color-success)"
        : props.$active
        ? "var(--text-primary)"
        : "var(--text-muted)"};
    z-index: 1;

    svg {
      width: 14px;
      height: 14px;
    }
  `,
  ItemContent: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    opacity: ${(props) =>
      props.$completed || props.$active || props.$error || props.$cancelled
        ? 1
        : 0.4};
  `,
  ItemLabel: styled.span`
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: ${(props) =>
      props.$completed || props.$active || props.$error || props.$cancelled
        ? "600"
        : "500"};
    color: ${(props) =>
      props.$error
        ? "var(--color-error)"
        : props.$cancelled
        ? "var(--text-secondary)"
        : props.$active
        ? "var(--text-primary)"
        : "inherit"};
  `,
  ItemDate: styled.span`
    font-size: 0.75rem;
    color: var(--text-secondary);
  `,
};

const OrderTimeline = ({ timeline, formatDate }) => {
  const transformedTimeline = useMemo(
    () => (timeline?.length ? transformTimeline(timeline) : []),
    [timeline]
  );

  if (!timeline || timeline.length === 0) return null;

  return (
    <S.ContentCard>
      <S.SectionTitle>
        <S.TitleGroup>
          <S.TitleIcon>
            <Clock size={24} />
          </S.TitleIcon>
          Order Timeline
        </S.TitleGroup>
      </S.SectionTitle>

      <S.TimelineContainer>
        {transformedTimeline.map((item, index) => (
          <S.TimelineItem key={index}>
            <S.IconContainer
              $completed={item.isCompleted}
              $active={item.isActive}
              $error={item.isFailed}
              $cancelled={item.isCancelled}
            >
              {item.isFailed ? (
                <XCircle />
              ) : item.isCancelled ? (
                <MinusCircle />
              ) : item.isCompleted ? (
                <Check />
              ) : item.isActive ? (
                <CircleDot />
              ) : (
                <Circle />
              )}
            </S.IconContainer>
            <S.ItemContent
              $completed={item.isCompleted}
              $active={item.isActive}
              $error={item.isFailed}
              $cancelled={item.isCancelled}
            >
              <S.ItemLabel
                $completed={item.isCompleted}
                $active={item.isActive}
                $error={item.isFailed}
                $cancelled={item.isCancelled}
              >
                {item.label}
              </S.ItemLabel>
              <S.ItemDate>
                {item.isCompleted || item.isFailed || item.isCancelled
                  ? formatDate
                    ? formatDate(item.at)
                    : item.at
                  : "Pending"}
              </S.ItemDate>
            </S.ItemContent>
          </S.TimelineItem>
        ))}
      </S.TimelineContainer>
    </S.ContentCard>
  );
};

export default OrderTimeline;

