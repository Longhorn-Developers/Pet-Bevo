import { useBlocker } from '@/features/blocker/useBlocker';
import { Panel } from '../Panel/Panel';
import { RectangularButton, SquareButton } from '../Button/Button';
import { addBlocked, removeBlocked } from '@/features/blocker/storage';
import ExitIcon from '@/assets/icons/Exit icon.svg?react';
import domains from '@/features/blocker/domains.json';

export function BlockerList() {
  const blocked = useBlocker();
  const [value, setValue] = useState('');

  return (
    <>
      <p className="text-3xl">Blocked Sites</p>
      <Panel className="flex items-center justify-between" color="green1">
        <input
          list="domain-list"
          type="url"
          className="text-2xl"
          placeholder="Enter a URL to block"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <datalist id="domain-list">
          {domains.map((domain) => (
            <option value={domain} />
          ))}
        </datalist>
        <RectangularButton color="orange" onClick={() => addBlocked(value)}>
          <p>Add</p>
        </RectangularButton>
      </Panel>
      <p>{value}</p>
      {blocked.map((hostname, index) => (
        <Panel
          color="cream2"
          className="flex items-center justify-between mt-2"
        >
          <p className="text-2xl">{hostname}</p>
          <SquareButton
            color="orange"
            radius="4"
            onClick={() => removeBlocked(index)}
          >
            <ExitIcon />
          </SquareButton>
          <SquareButton
            color="orange"
            radius="4"
            onClick={() => removeBlocked(index)}
          >
            <ExitIcon />
          </SquareButton>
        </Panel>
      ))}
    </>
  );
}
