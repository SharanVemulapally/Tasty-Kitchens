import React from 'react'

export const Oval = ({
  height = 40,
  width = 50,
  color = '#F7931E',
  secondaryColor,
  strokeWidth = 4,
  strokeWidthSecondary,
  ariaLabel = 'oval-loading',
  visible = true,
  wrapperStyle,
  wrapperClass,
}) => {
  if (!visible) return null

  const resolvedSecondaryColor =
    secondaryColor || (color === 'gold' ? 'rgba(255, 215, 0, 0.25)' : 'rgba(247, 147, 30, 0.25)')
  const resolvedColor = color === 'gold' ? '#F7931E' : color

  return (
    <div
      role="status"
      aria-label={ariaLabel}
      className={wrapperClass}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...wrapperStyle,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 38 38"
        xmlns="http://www.w3.org/2000/svg"
        stroke={resolvedColor}
        style={{ animation: 'spin 1s linear infinite' }}
      >
        <g fill="none" fillRule="evenodd">
          <g transform="translate(1 1)" strokeWidth={strokeWidth}>
            <circle
              strokeOpacity="0.25"
              cx="18"
              cy="18"
              r="18"
              stroke={resolvedSecondaryColor}
              strokeWidth={strokeWidthSecondary || strokeWidth}
            />
            <path d="M36 18c0-9.94-8.06-18-18-18">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 18 18"
                to="360 18 18"
                dur="0.9s"
                repeatCount="indefinite"
              />
            </path>
          </g>
        </g>
      </svg>
    </div>
  )
}

export default Oval
