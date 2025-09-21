type TitleProps = {
    title: string,
    subTitle: string,
}

function Title({ title, subTitle }: TitleProps) {
  return (
    <div className="section-title">
      <h2>
        {title} <span>{subTitle}</span>
      </h2>
    </div>
  );
}

export default Title