import PropTypes from 'prop-types';
import OptionSize from './OptionSize';
import OptionColor from './OptionColor';
import Button from '../Button/Button';
import styles from './Product.module.scss';

const ProductForm = ({
	title,
	colors,
	sizes,
	currentColor,
	currentSize,
	onColorChange,
	onSizeChange,
	price,
	onAddToCart,
}) => {
	return (
		<form>
			<div className={styles.sizes}>
				<h3 className={styles.optionLabel}>Sizes</h3>
				<ul className={styles.choices}>
					{sizes.map((size) => (
						<OptionSize
							key={size.name}
							size={size}
							currentSize={currentSize}
							onSizeChange={onSizeChange}
						/>
					))}
				</ul>
			</div>
			<div className={styles.colors}>
				<h3 className={styles.optionLabel}>Colors</h3>
				<ul className={styles.choices}>
					{colors.map((color) => (
						<OptionColor
							key={color}
							color={color}
							currentColor={currentColor}
							onColorChange={onColorChange}
						/>
					))}
				</ul>
			</div>
			<Button className={styles.button} onClick={onAddToCart}>
				<span className='fa fa-shopping-cart' />
			</Button>
		</form>
	);
};

ProductForm.propTypes = {
	title: PropTypes.string.isRequired,
	colors: PropTypes.array.isRequired,
	sizes: PropTypes.array.isRequired,
	currentColor: PropTypes.string.isRequired,
	currentSize: PropTypes.string.isRequired,
	onColorChange: PropTypes.func.isRequired,
	onSizeChange: PropTypes.func.isRequired,
	price: PropTypes.number.isRequired,
	onAddToCart: PropTypes.func.isRequired,
};

export default ProductForm;
