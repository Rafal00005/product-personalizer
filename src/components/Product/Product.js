import PropTypes from 'prop-types';
import { useState, useMemo } from 'react';
import ProductImage from './ProductImage';
import ProductForm from './ProductForm';
import styles from './Product.module.scss';

const Product = (props) => {
	const [currentColor, setCurrentColor] = useState(props.colors[0]);
	const [currentSize, setCurrentSize] = useState(props.sizes[0].name);

	// Memoized price - liczy się tylko gdy currentSize, basePrice lub sizes się zmienią
	const price = useMemo(() => {
		const selectedSize = props.sizes.find((size) => size.name === currentSize);
		return props.basePrice + (selectedSize?.additionalPrice || 0);
	}, [currentSize, props.basePrice, props.sizes]);

	// Handle add to cart button
	const handleAddToCart = (e) => {
		e.preventDefault();
		console.log({
			name: props.title,
			price: price, // było getPrice()
			color: currentColor,
			size: currentSize,
		});
	};

	return (
		<article className={styles.product}>
			<ProductImage
				name={props.name}
				title={props.title}
				currentColor={currentColor}
			/>
			<div>
				<header>
					<h2 className={styles.name}>{props.title}</h2>
					<span className={styles.price}>Price: {price}$</span>
				</header>
				<ProductForm
					title={props.title}
					colors={props.colors}
					sizes={props.sizes}
					currentColor={currentColor}
					currentSize={currentSize}
					onColorChange={setCurrentColor}
					onSizeChange={setCurrentSize}
					price={price}
					onAddToCart={handleAddToCart}
				/>
			</div>
		</article>
	);
};

Product.propTypes = {
	id: PropTypes.number.isRequired,
	name: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	colors: PropTypes.array.isRequired,
	sizes: PropTypes.array.isRequired,
	basePrice: PropTypes.number.isRequired,
};

export default Product;
