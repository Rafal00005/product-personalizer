import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './Product.module.scss';

const OptionSize = ({ size, currentSize, onSizeChange }) => {
	return (
		<li>
			<button
				type='button'
				onClick={() => onSizeChange(size.name)}
				className={clsx(currentSize === size.name && styles.active)}
			>
				{size.name}
			</button>
		</li>
	);
};

OptionSize.propTypes = {
	size: PropTypes.shape({
		name: PropTypes.string.isRequired,
		additionalPrice: PropTypes.number.isRequired,
	}).isRequired,
	currentSize: PropTypes.string.isRequired,
	onSizeChange: PropTypes.func.isRequired,
};

export default OptionSize;
