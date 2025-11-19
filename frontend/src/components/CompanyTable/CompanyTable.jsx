import PropTypes from 'prop-types'
import styles from './CompanyTable.module.css'

export function CompanyTable({ companies }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Industry</th>
            <th>Location</th>
            <th>Founded</th>
            <th>Employees</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.id}>
              <td>
                <div className={styles.companyName}>
                  <span className={styles.name}>{company.name}</span>
                  <a
                    href={company.website}
                    className={styles.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit site
                  </a>
                </div>
              </td>
              <td>{company.industry}</td>
              <td>{company.location}</td>
              <td>{company.foundedYear}</td>
              <td>{company.employeeCount.toLocaleString('en-IN')}</td>
              <td>
                <span className={`${styles.status} ${styles[company.status]}`}>
                  {company.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

CompanyTable.propTypes = {
  companies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      industry: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      foundedYear: PropTypes.number.isRequired,
      employeeCount: PropTypes.number.isRequired,
      website: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    }),
  ).isRequired,
}

