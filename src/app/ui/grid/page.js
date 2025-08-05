import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Row, Col, RatioRow } from '@/app/components/Grid/Grid';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <style>
                {`
                    .temp {background: none!important;  border-radius: 0; width: 100%;}
                    .temp > div {background: var(--bg-dark-box); border-radius: 1.2rem; padding: 1rem;}
                `}
            </style>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Grid</h2>
                <FlexBox direction="col" gap={1.6}>
                    <Row columns={1} className="temp">
                        <div>
                            <b>Evenly</b> Col-12
                        </div>
                    </Row>
                    <Row columns={2} spacing={2} className="temp">
                        {Array.from({ length: 2 }).map((_, idx) => (
                            <div key={idx}>Col-6</div>
                        ))}
                    </Row>
                    <Row columns={3} spacing={2} className="temp">
                        {Array.from({ length: 3 }).map((_, idx) => (
                            <div key={idx}>Col-4</div>
                        ))}
                    </Row>
                    <Row columns={4} spacing={2} className="temp">
                        {Array.from({ length: 4 }).map((_, idx) => (
                            <div key={idx}>Col-3</div>
                        ))}
                    </Row>
                    <Row columns={6} spacing={2} className="temp">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <div key={idx}>Col-2</div>
                        ))}
                    </Row>
                    <Row columns={12} spacing={2} className="temp">
                        {Array.from({ length: 12 }).map((_, idx) => (
                            <div key={idx}>Col-1</div>
                        ))}
                    </Row>
                </FlexBox>
                <h2 className={styles.uiTitle}>Responsive Grid (sm, md, lg)</h2>
                <Row columns={6} sm={1} md={3} spacing={1} className="temp">
                    {Array.from({ length: 6 }).map((_, idx) => (
                        <div key={idx}>Col-2</div>
                    ))}
                </Row>
                <h2 className={styles.uiTitle}>Ratio Grid</h2>
                <FlexBox direction="col" gap={1.6}>
                    <RatioRow spacing="0.8" className="temp">
                        <Col size="1">
                            <b>Ratio</b> 10%
                        </Col>
                        <Col size="9">90%</Col>
                    </RatioRow>
                    <RatioRow spacing="0.8" className="temp">
                        <Col size="2">
                            <b>Ratio</b> 20%
                        </Col>
                        <Col size="8">80%</Col>
                    </RatioRow>
                    <RatioRow spacing="0.8" className="temp">
                        <Col size="3">
                            <b>Ratio</b> 30%
                        </Col>
                        <Col size="7">70%</Col>
                    </RatioRow>
                    <RatioRow spacing="0.8" className="temp">
                        <Col size="4">
                            <b>Ratio</b> 40%
                        </Col>
                        <Col size="6">60%</Col>
                    </RatioRow>
                </FlexBox>
            </div>
        </>
    );
}
