import SurveyWrapper from './Survey';
import SurveyChip from './SurveyChip';
import SurveyChipGroup from './SurveyChipGroup';
import SurveySection from './SurveySection';

const Survey = SurveyWrapper;
Survey.Section = SurveySection;
Survey.ChipGroup = SurveyChipGroup;
Survey.Chip = SurveyChip;

export default Survey;
