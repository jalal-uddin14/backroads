const Tour = ({tour}) => {
    const { id, image, date, title, info, location, duration, price } = tour;
  return (
    <article key={id} class="tour-card">
        <div class="tour-img-container">
            <img src={image} class="tour-img" alt="" />
            <p class="tour-date">{date}</p>
        </div>
        <div class="tour-info">
            <div class="tour-title">
            <h4>{title}</h4>
            </div>
            <p>{info}</p>
            <div class="tour-footer">
            <p>
                <span><i class="fas fa-map"></i></span> {location}
            </p>
            <p>{duration} days</p>
            <p>from ${price}</p>
            </div>
        </div>
    </article>
  );
};

export default Tour;