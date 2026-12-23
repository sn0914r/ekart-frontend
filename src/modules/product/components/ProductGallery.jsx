import { useState } from "react";
import styled from "@emotion/styled";

const S = {
  GalleryContainer: styled.div`
    position: relative;
    display: flex;
    flex-direction: row;
    gap: 1.5rem;
    width: 100%;
    align-items: flex-start;

    @media (min-width: 992px) {
      padding-right: ${(props) =>
        props.$hasThumbnails ? "calc(80px + 1.5rem)" : "0"};
    }

    @media (max-width: 991px) {
      flex-direction: column-reverse;
    }
  `,
  MainImageWrapper: styled.div`
    flex: 1;
    aspect-ratio: 3 / 4;
    background: var(--bg-secondary, #f9f9f9);
    border-radius: 4px;
    overflow: hidden;
    position: relative;

    @media (max-width: 991px) {
      width: 100%;
    }
  `,
  MainImage: styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 0.3s ease;
  `,
  NoImage: styled.div`
    padding: 2rem;
    text-align: center;
    color: var(--text-secondary, #999);
  `,
  ThumbnailList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 80px;

    @media (min-width: 992px) {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      overflow-y: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    @media (max-width: 991px) {
      flex-direction: row;
      width: 100%;
      overflow-x: auto;
      padding-bottom: 0.5rem;

      &::-webkit-scrollbar {
        display: none;
      }
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `,
  Thumbnail: styled.img`
    width: 80px;
    height: 100px;
    flex-shrink: 0;
    object-fit: cover;
    border-radius: 4px;
    cursor: pointer;
    border: 2px solid
      ${(props) =>
        props.$active ? "var(--color-black, #000)" : "transparent"};
    box-shadow: ${(props) =>
      props.$active ? "0 4px 8px rgba(0, 0, 0, 0.15)" : "none"};
    opacity: ${(props) => (props.$active ? 1 : 0.6)};
    transition: all 0.2s ease;

    @media (max-width: 576px) {
      width: 60px;
      height: 80px;
    }

    &:hover {
      opacity: 1;
    }
  `,
};

const ProductGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const activeImage =
    selectedImage && images.includes(selectedImage)
      ? selectedImage
      : images[0] || null;

  if (!images.length || !activeImage) {
    return (
      <S.GalleryContainer>
        <S.MainImageWrapper>
          <S.NoImage>No Image Available</S.NoImage>
        </S.MainImageWrapper>
      </S.GalleryContainer>
    );
  }

  return (
    <S.GalleryContainer $hasThumbnails={images.length > 1}>
      <S.MainImageWrapper>
        <S.MainImage src={activeImage} alt="Product Viewer" loading="lazy" />
      </S.MainImageWrapper>
      {images.length > 1 && (
        <S.ThumbnailList>
          {images.map((img, i) => (
            <S.Thumbnail
              key={i}
              src={img}
              alt={`Thumbnail ${i + 1}`}
              $active={activeImage === img}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </S.ThumbnailList>
      )}
    </S.GalleryContainer>
  );
};

export default ProductGallery;
