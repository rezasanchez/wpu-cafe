import styles from "./Select.module.css";

interface Option {
  value: string;
  label: string;
}

interface PropTypes {
  label?: string;
  name: string;
  id: string;
  require?: boolean;
  className?: string;
  option: Option[];
}

const Select = (props: PropTypes) => {
  const { label, name, id, require, className, option } = props;

  return (
    <label htmlFor={id} className={styles.label}>
      {label}
      <select
        id={id}
        className={`${styles.select} ${className}`}
        name={name}
        required={require}
      >
        {option.map((option: Option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default Select;
