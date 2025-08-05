import { SummaryHeader, SummaryCard, SummaryStats, SummaryProgressBar } from '@/app/components/SummaryStats';

export default function MyStatus() {
    return (
        <SummaryCard>
            <SummaryHeader
                image={<img src="/temp/user_level.svg" width="56" height="56" alt="유저 등급" />}
                point="3,000"
                progress={<SummaryProgressBar value={30} max={100} />}
            />
            <SummaryStats
                items={[
                    { label: '누적 학습', value: '97시간' },
                    { label: '학습한 클래스', value: '15개' },
                    { label: '학습한 로드맵', value: '5개' },
                ]}
            />
        </SummaryCard>
    );
}
