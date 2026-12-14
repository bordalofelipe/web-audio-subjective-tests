import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select from '@mui/material/Select';
import Slider from '@mui/material/Slider';


function valuetext(value) {
    return `${value}`;
  }

export default function ScaleBlock({question, handleOptionSelect, audioIndex, questionIndex, selectedOptions}) {
    const answered = selectedOptions[audioIndex] !== undefined && selectedOptions[audioIndex] !== '';

    if (question.scale.type === 'discrete') {
        return (
            <RadioGroup
                row
                name={`question-${audioIndex + '_' + questionIndex}`}
                value={selectedOptions[audioIndex] ?? ''}
                onChange={(e) => handleOptionSelect(e.target.value, audioIndex)}
            >
                {question.scale.labels.map((option, optionIndex) => (
                    <FormControlLabel
                        key={audioIndex + '_' + optionIndex}
                        value={option}
                        control={<Radio />}
                        label={option}
                    />
                ))}
            </RadioGroup>
        )
    }
    if (question.scale.type === 'dropdown') {
        const labelId = `select-label-${audioIndex}_${questionIndex}`;
        return (
            <FormControl className="scale-dropdown" size="small">
                <InputLabel id={labelId}>Select</InputLabel>
                <Select
                    labelId={labelId}
                    label="Select"
                    value={selectedOptions[audioIndex] ?? ''}
                    onChange={(e) => handleOptionSelect(e.target.value, audioIndex)}
                >
                    {question.scale.labels.map((option, optionIndex) => (
                        <MenuItem key={audioIndex + '_' + optionIndex} value={option}>
                            {option}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        )
    }
    if (question.scale.type === 'continuous'){
        const { labels, values, range } = question.scale;
        const marks = labels.map((label, index) => {
            return {
                value: values[index],
                label: label
            }
        })
        // With more values than labels, the values are the edges of bands: center each label in its band.
        // Otherwise each label stays on its own value.
        const labelStyles = {};
        if (values?.length > labels.length) {
            labels.forEach((label, index) => {
                const halfBand = (values[index + 1] - values[index]) / 2 / (range[1] - range[0]);
                labelStyles[`& .MuiSlider-markLabel[data-index="${index}"]`] = { marginLeft: `${halfBand * 100}%` };
            });
        }

        return (
        <div className="scale-continuous">
            <p className="ui-label">{question.scale.borderLabels? question.scale.borderLabels[0]: null}</p>
            <Slider
              aria-label="Temperature"
              defaultValue={(question.scale.range[1]+question.scale.range[0])/2}
              getAriaValueText={valuetext}
              valueLabelDisplay="off"
              marks={marks}
              onChange={(e) => handleOptionSelect(e.target.value, audioIndex)}
              sx={{color: answered ? 'var(--color-accent)' : 'gray', ...labelStyles}}
              min={question.scale.range[0]}
              max={question.scale.range[1]}
            />
            <p className="ui-label">{question.scale.borderLabels? question.scale.borderLabels[1]: null}</p>
        </div>
        )
    }

    return <p>Error! scale type not supported</p>
}
