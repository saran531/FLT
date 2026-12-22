import { useLocation } from 'react-router-dom'
import { getRouteInsights } from '../../data/routeInsightsData'
import '../../styles/routeInsights.css'

/**
 * Shared, route-specific GEO/AEO section for inner pages.
 * Home and unknown routes intentionally render nothing.
 */
function RouteInsights() {
  const { pathname } = useLocation()
  const insights = getRouteInsights(pathname)
  if (!insights) return null

  return (
    <section
      className="flt-route-insights"
      aria-labelledby="route-insights-heading"
    >
      <div className="container">
        <header className="flt-route-insights-header">
          <p className="flt-route-insights-eyebrow">{insights.eyebrow}</p>
          <h2 id="route-insights-heading" className="flt-route-insights-heading">
            {insights.heading}
          </h2>
          <p className="flt-route-insights-intro">{insights.intro}</p>
        </header>

        <div className="flt-route-insights-body">
          {insights.paragraphs.map((paragraph) => (
            <p key={paragraph} className="flt-route-insights-paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        {insights.checklist.length > 0 && (
          <div className="flt-route-insights-panel">
            <h3 className="flt-route-insights-subheading">
              {insights.checklistTitle}
            </h3>
            <ul className="flt-route-insights-list">
              {insights.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flt-route-insights-stats">
          {insights.stats.map((stat) => (
            <article key={stat.title} className="flt-route-insights-stat">
              <p className="flt-route-insights-figure">{stat.value}</p>
              <p className="flt-route-insights-stat-title">{stat.title}</p>
              <p className="flt-route-insights-stat-note">{stat.note}</p>
              <a
                className="flt-route-insights-source"
                href={stat.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source: {stat.sourceLabel}
              </a>
            </article>
          ))}
        </div>

        <blockquote className="flt-route-insights-quote">
          <p>&ldquo;{insights.quote.text}&rdquo;</p>
          <footer>
            <cite>{insights.quote.attribution}</cite>
          </footer>
        </blockquote>

        <div className="flt-route-insights-faq">
          <h2 className="flt-route-insights-subheading">{insights.faqHeading}</h2>
          <div className="flt-route-insights-questions">
            {insights.questions.map((item) => (
              <div key={item.q} className="flt-route-insights-question">
                <h3>{item.q}</h3>
                <p className="flt-route-insights-answer">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default RouteInsights
