import BoardFilterWrapper from './BoardFilter';
import BoardFilterInput from './BoardFilterInput';
import BoardFilterSelect from './BoardFilterSelect';

const BoardFilter = BoardFilterWrapper;
BoardFilter.Select = BoardFilterSelect;
BoardFilter.Input = BoardFilterInput;

export default BoardFilter;
