import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './Product.module.scss';

const OptionColor = ({ color, currentColor, onColorChange }) => {
	const colorClassName = `color${
		color.charAt(0).toUpperCase() + color.slice(1)
	}`;

	return (
		<li>
			<button
				type='button'
				onClick={() => onColorChange(color)}
				className={clsx(
					styles[colorClassName],
					currentColor === color && styles.active
				)}
			/>
		</li>
	);
};

OptionColor.propTypes = {
	color: PropTypes.string.isRequired,
	currentColor: PropTypes.string.isRequired,
	onColorChange: PropTypes.func.isRequired,
};

export default OptionColor;
