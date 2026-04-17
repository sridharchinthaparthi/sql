/**
 * questions.js — 100 SQL Practice Questions
 * Organized by difficulty: beginner (1-35), intermediate (36-70), advanced (71-100)
 * Each question has: id, level, title, description, hint, answer
 */

window.QUESTIONS = [

  // ═══════════════════════════════════════════════
  //  BEGINNER (1–35)
  // ═══════════════════════════════════════════════

  {
    id: 1, level: "beginner",
    title: "Select All Employees",
    description: "Retrieve all columns and all rows from the employees table.",
    hints: [`Think about what command retrieves data from a table.`, `You need a SELECT statement — what do you put after it to get every column?`, `SELECT * FROM employees;`],
    answer: "SELECT * FROM employees;"
  },
  {
    id: 2, level: "beginner",
    title: "Select Specific Columns",
    description: "Show only first_name, last_name, and job_title for all employees.",
    hints: [`You don't always need every column — you can pick specific ones.`, `List the column names you need after SELECT, separated by commas.`, `SELECT first_name, last_name, job_title FROM employees;`],
    answer: "SELECT first_name, last_name, job_title FROM employees;"
  },
  {
    id: 3, level: "beginner",
    title: "Filter by Department",
    description: "Find all employees who belong to department ID 1 (Engineering).",
    hints: [`You need to narrow down rows based on a condition.`, `Use a WHERE clause — what column identifies the department?`, `WHERE dept_id = 1`],
    answer: "SELECT * FROM employees WHERE dept_id = 1;"
  },
  {
    id: 4, level: "beginner",
    title: "Limit Results",
    description: "Retrieve the first 10 employees from the table.",
    hints: [`You don't want all rows — just the first few.`, `There's a clause that cuts the result to a fixed number of rows.`, `Add LIMIT 10 at the end of your query.`],
    answer: "SELECT * FROM employees LIMIT 10;"
  },
  {
    id: 5, level: "beginner",
    title: "Order by Salary",
    description: "List all employees ordered by salary in descending order.",
    hints: [`The order of rows matters here — highest first.`, `Use ORDER BY on the salary column. Which direction is descending?`, `ORDER BY salary DESC`],
    answer: "SELECT * FROM employees ORDER BY salary DESC;"
  },
  {
    id: 6, level: "beginner",
    title: "Count All Employees",
    description: "Count the total number of employees in the table.",
    hints: [`You need a single number that represents the total count.`, `Aggregate functions work on a whole column — COUNT is what you need.`, `SELECT COUNT(*) AS total_employees FROM employees;`],
    answer: "SELECT COUNT(*) AS total_employees FROM employees;"
  },
  {
    id: 7, level: "beginner",
    title: "Unique Job Titles",
    description: "List all unique job titles across all employees.",
    hints: [`Some values repeat — you only want each one once.`, `There's a keyword that removes duplicate values from a result.`, `SELECT DISTINCT job_title FROM employees;`],
    answer: "SELECT DISTINCT job_title FROM employees;"
  },
  {
    id: 8, level: "beginner",
    title: "Employees with High Salary",
    description: "Find all employees who earn more than 100,000.",
    hints: [`You need to filter rows where a number exceeds a threshold.`, `Use a WHERE clause with a comparison operator on the salary column.`, `WHERE salary > 100000`],
    answer: "SELECT first_name, last_name, salary FROM employees WHERE salary > 100000;"
  },
  {
    id: 9, level: "beginner",
    title: "Filter by Status",
    description: "Show all active employees (status = 'active').",
    hints: [`You're filtering by a text value stored in a column.`, `Compare the status column to the string 'active' using WHERE.`, `WHERE status = 'active'`],
    answer: "SELECT * FROM employees WHERE status = 'active';"
  },
  {
    id: 10, level: "beginner",
    title: "Employees with NULL Manager",
    description: "Find all employees who have no manager (top-level managers).",
    hints: [`Some employees have no one above them — their manager field is empty.`, `In SQL, empty values are NULL. There's a special way to check for them.`, `WHERE manager_id IS NULL`],
    answer: "SELECT first_name, last_name, job_title FROM employees WHERE manager_id IS NULL;"
  },
  {
    id: 11, level: "beginner",
    title: "Average Salary",
    description: "Calculate the average salary of all employees.",
    hints: [`You need one number that represents the typical salary.`, `AVG() is an aggregate function — apply it to the salary column.`, `SELECT AVG(salary) AS avg_salary FROM employees;`],
    answer: "SELECT AVG(salary) AS avg_salary FROM employees;"
  },
  {
    id: 12, level: "beginner",
    title: "Maximum and Minimum Salary",
    description: "Find the highest and lowest salaries in the employees table.",
    hints: [`You need both the highest and the lowest in the same query.`, `MAX() and MIN() are aggregate functions you can use together.`, `SELECT MAX(salary) AS max_salary, MIN(salary) AS min_salary FROM employees;`],
    answer: "SELECT MAX(salary) AS max_salary, MIN(salary) AS min_salary FROM employees;"
  },
  {
    id: 13, level: "beginner",
    title: "All Departments",
    description: "List all departments with their name and location.",
    hints: [`You're querying a different table this time.`, `Just SELECT the columns you need from the departments table.`, `SELECT dept_id, dept_name, location FROM departments;`],
    answer: "SELECT dept_id, dept_name, location FROM departments;"
  },
  {
    id: 14, level: "beginner",
    title: "Filter by Name Pattern",
    description: "Find all employees whose first name starts with the letter 'A'.",
    hints: [`You're filtering by a pattern in a text column, not an exact match.`, `LIKE lets you match patterns — % is a wildcard for any characters.`, `WHERE first_name LIKE 'A%'`],
    answer: "SELECT * FROM employees WHERE first_name LIKE 'A%';"
  },
  {
    id: 15, level: "beginner",
    title: "Sort Alphabetically",
    description: "List all employees sorted by last name alphabetically.",
    hints: [`The default order is random — you need alphabetical.`, `ORDER BY on a text column sorts alphabetically. ASC is ascending.`, `ORDER BY last_name ASC`],
    answer: "SELECT first_name, last_name FROM employees ORDER BY last_name ASC;"
  },
  {
    id: 16, level: "beginner",
    title: "Total Salary Budget",
    description: "Calculate the total salary expenditure across all employees.",
    hints: [`You need to add up all values in a column.`, `SUM() is an aggregate function — apply it to salary.`, `SELECT SUM(salary) AS total_salary FROM employees;`],
    answer: "SELECT SUM(salary) AS total_salary FROM employees;"
  },
  {
    id: 17, level: "beginner",
    title: "Employees in Range",
    description: "Find employees with salary between 60,000 and 90,000.",
    hints: [`You want rows where a number falls within two boundaries.`, `You could use two comparisons with AND, or there's a shorthand keyword.`, `WHERE salary BETWEEN 60000 AND 90000`],
    answer: "SELECT first_name, last_name, salary FROM employees WHERE salary BETWEEN 60000 AND 90000;"
  },
  {
    id: 18, level: "beginner",
    title: "Filter Multiple Departments",
    description: "Show employees from departments 1, 2, or 3.",
    hints: [`You need to match against several possible values at once.`, `You could chain ORs, or use the IN keyword with a list.`, `WHERE dept_id IN (1, 2, 3)`],
    answer: "SELECT first_name, last_name, dept_id FROM employees WHERE dept_id IN (1, 2, 3);"
  },
  {
    id: 19, level: "beginner",
    title: "Count by Status",
    description: "Count how many employees are active and how many are inactive.",
    hints: [`You need a count broken down by a category.`, `GROUP BY splits rows into groups — use it with COUNT(*).`, `SELECT status, COUNT(*) AS count FROM employees GROUP BY status;`],
    answer: "SELECT status, COUNT(*) AS count FROM employees GROUP BY status;"
  },
  {
    id: 20, level: "beginner",
    title: "Projects List",
    description: "List all projects with their name, status, and budget.",
    hints: [`You're just fetching data from a different table.`, `SELECT the columns you need from the projects table.`, `SELECT project_name, status, budget FROM projects;`],
    answer: "SELECT project_name, status, budget FROM projects;"
  },
  {
    id: 21, level: "beginner",
    title: "Active Projects",
    description: "Show only projects that are currently active.",
    hints: [`You want only one category of project.`, `Filter with WHERE on the status column — what value are you looking for?`, `WHERE status = 'active'`],
    answer: "SELECT * FROM projects WHERE status = 'active';"
  },
  {
    id: 22, level: "beginner",
    title: "Employees Hired After 2020",
    description: "Find all employees who were hired after January 1, 2020.",
    hints: [`Dates are stored as text — you can still compare them like strings.`, `Use WHERE with a > comparison on hire_date.`, `WHERE hire_date > '2020-01-01'`],
    answer: "SELECT first_name, last_name, hire_date FROM employees WHERE hire_date > '2020-01-01';"
  },
  {
    id: 23, level: "beginner",
    title: "Column Alias",
    description: "Select first_name as 'First Name', last_name as 'Surname', salary as 'Monthly Pay'.",
    hints: [`Column names in results don't have to match the original names.`, `Use the AS keyword after a column name to rename it.`, `SELECT first_name AS 'First Name', last_name AS 'Surname', salary AS 'Monthly Pay' FROM employees;`],
    answer: "SELECT first_name AS 'First Name', last_name AS 'Surname', salary AS 'Monthly Pay' FROM employees;"
  },
  {
    id: 24, level: "beginner",
    title: "Concatenate Name",
    description: "Show full employee names by combining first_name and last_name.",
    hints: [`You need to combine two text columns into one.`, `In SQLite, the || operator concatenates strings.`, `SELECT first_name || ' ' || last_name AS full_name FROM employees;`],
    answer: "SELECT first_name || ' ' || last_name AS full_name FROM employees;"
  },
  {
    id: 25, level: "beginner",
    title: "Exclude a Department",
    description: "List all employees NOT in the Finance department (dept_id = 4).",
    hints: [`You want every row except those in one specific department.`, `Use a WHERE clause with a 'not equal' operator.`, `WHERE dept_id != 4`],
    answer: "SELECT first_name, last_name, dept_id FROM employees WHERE dept_id != 4;"
  },
  {
    id: 26, level: "beginner",
    title: "Count Employees per Department",
    description: "Count how many employees are in each department.",
    hints: [`You need one count per department — not a total.`, `GROUP BY dept_id groups the rows, then COUNT(*) counts each group.`, `SELECT dept_id, COUNT(*) AS emp_count FROM employees GROUP BY dept_id;`],
    answer: "SELECT dept_id, COUNT(*) AS emp_count FROM employees GROUP BY dept_id;"
  },
  {
    id: 27, level: "beginner",
    title: "Sum Budget by Department",
    description: "Show the total budget for each department from the departments table.",
    hints: [`The budget is already stored per department — no aggregation needed.`, `Just select dept_name and budget from the departments table and sort it.`, `SELECT dept_name, budget FROM departments ORDER BY budget DESC;`],
    answer: "SELECT dept_name, budget FROM departments ORDER BY budget DESC;"
  },
  {
    id: 28, level: "beginner",
    title: "Top 5 Highest Paid",
    description: "Find the top 5 highest paid employees.",
    hints: [`You want just the top few rows from an ordered result.`, `Sort by salary descending, then restrict the number of rows returned.`, `ORDER BY salary DESC LIMIT 5`],
    answer: "SELECT first_name, last_name, salary FROM employees ORDER BY salary DESC LIMIT 5;"
  },
  {
    id: 29, level: "beginner",
    title: "Employees Without Email",
    description: "Find any employees where email IS NULL.",
    hints: [`You're looking for rows where a column has no value at all.`, `NULL means missing data — use IS NULL to check for it.`, `WHERE email IS NULL`],
    answer: "SELECT * FROM employees WHERE email IS NULL;"
  },
  {
    id: 30, level: "beginner",
    title: "Case Insensitive Search",
    description: "Find employees whose job title contains the word 'engineer' (any case).",
    hints: [`You need a case-insensitive text search.`, `LIKE can match partial strings. Use LOWER() to normalise the column first.`, `WHERE LOWER(job_title) LIKE '%engineer%'`],
    answer: "SELECT first_name, last_name, job_title FROM employees WHERE LOWER(job_title) LIKE '%engineer%';"
  },
  {
    id: 31, level: "beginner",
    title: "Multiple Conditions (AND)",
    description: "Find active employees in department 1 with salary > 80000.",
    hints: [`Multiple conditions must all be true at the same time.`, `Chain conditions with AND — each one must be satisfied.`, `WHERE status = 'active' AND dept_id = 1 AND salary > 80000`],
    answer: "SELECT * FROM employees WHERE status = 'active' AND dept_id = 1 AND salary > 80000;"
  },
  {
    id: 32, level: "beginner",
    title: "Multiple Conditions (OR)",
    description: "Find employees who are either in Sales (dept 5) or earn over 150,000.",
    hints: [`At least one of the conditions needs to be true.`, `Use OR between your conditions — if either is true, the row is included.`, `WHERE dept_id = 5 OR salary > 150000`],
    answer: "SELECT first_name, last_name, dept_id, salary FROM employees WHERE dept_id = 5 OR salary > 150000;"
  },
  {
    id: 33, level: "beginner",
    title: "Salary Rounded",
    description: "Show each employee's name and their salary rounded to the nearest thousand.",
    hints: [`You need to round a number to a specific precision.`, `ROUND() takes a value and a number of decimal places. Negative precision rounds left of the decimal.`, `ROUND(salary, -3)`],
    answer: "SELECT first_name, last_name, ROUND(salary, -3) AS rounded_salary FROM employees;"
  },
  {
    id: 34, level: "beginner",
    title: "Count Projects per Status",
    description: "Count how many projects are in each status (active, completed).",
    hints: [`You need a count split by a text category.`, `GROUP BY status in the projects table, then COUNT(*) each group.`, `SELECT status, COUNT(*) AS count FROM projects GROUP BY status;`],
    answer: "SELECT status, COUNT(*) AS count FROM projects GROUP BY status;"
  },
  {
    id: 35, level: "beginner",
    title: "Employees Hired in 2019",
    description: "Find all employees hired during the year 2019.",
    hints: [`You're filtering by a year, but hire_date is a full date string.`, `Use LIKE with a wildcard to match dates that start with '2019'.`, `WHERE hire_date LIKE '2019%'`],
    answer: "SELECT first_name, last_name, hire_date FROM employees WHERE hire_date LIKE '2019%';"
  },

  // ═══════════════════════════════════════════════
  //  INTERMEDIATE (36–70)
  // ═══════════════════════════════════════════════

  {
    id: 36, level: "intermediate",
    title: "INNER JOIN — Dept Name",
    description: "Show each employee's full name along with their department name.",
    hints: [`Two tables share a common column — use it to connect them.`, `JOIN the employees and departments tables. What column do they share?`, `JOIN departments d ON e.dept_id = d.dept_id`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;`
  },
  {
    id: 37, level: "intermediate",
    title: "LEFT JOIN — Dept Budget",
    description: "Show all employees with their department name and budget. Include employees even if no department match.",
    hints: [`You want all employees even if some have no department match.`, `A LEFT JOIN keeps all rows from the left table even with no match.`, `LEFT JOIN departments d ON e.dept_id = d.dept_id`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name, d.budget
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;`
  },
  {
    id: 38, level: "intermediate",
    title: "Employee and Their Manager",
    description: "Show each employee's name alongside their manager's name using a self-join.",
    hints: [`The manager is also an employee — the employees table references itself.`, `Join employees to itself: one alias for the employee, one for the manager.`, `LEFT JOIN employees m ON e.manager_id = m.emp_id`],
    answer: `SELECT e.first_name || ' ' || e.last_name AS employee,
       m.first_name || ' ' || m.last_name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;`
  },
  {
    id: 39, level: "intermediate",
    title: "JOIN Three Tables",
    description: "Show employee names, their department, and projects they are assigned to.",
    hints: [`You need data from four tables — chain the JOINs together.`, `employees → departments, employees → emp_projects → projects.`, `JOIN departments d ON e.dept_id = d.dept_id JOIN emp_projects ep ON e.emp_id = ep.emp_id JOIN projects p ON ep.project_id = p.project_id`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name, p.project_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
JOIN emp_projects ep ON e.emp_id = ep.emp_id
JOIN projects p ON ep.project_id = p.project_id;`
  },
  {
    id: 40, level: "intermediate",
    title: "GROUP BY with HAVING",
    description: "Find departments that have more than 4 employees.",
    hints: [`You want groups that exceed a count threshold — not just any group.`, `GROUP BY first, then use HAVING (not WHERE) to filter the groups.`, `HAVING COUNT(e.emp_id) > 4`],
    answer: `SELECT d.dept_name, COUNT(e.emp_id) AS emp_count
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(e.emp_id) > 4;`
  },
  {
    id: 41, level: "intermediate",
    title: "Average Salary by Department",
    description: "Calculate the average salary for each department, ordered by average descending.",
    hints: [`You need AVG per department, not overall.`, `GROUP BY dept_id and use AVG(salary). JOIN to get the dept name.`, `GROUP BY d.dept_id, d.dept_name — then ORDER BY avg_salary DESC`],
    answer: `SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY avg_salary DESC;`
  },
  {
    id: 42, level: "intermediate",
    title: "Subquery — Above Average Salary",
    description: "Find all employees who earn more than the company average salary.",
    hints: [`Compare each row's salary to a single value computed from all rows.`, `Use a subquery inside WHERE to calculate the overall average.`, `WHERE salary > (SELECT AVG(salary) FROM employees)`],
    answer: `SELECT first_name, last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`
  },
  {
    id: 43, level: "intermediate",
    title: "Employees on Multiple Projects",
    description: "Find employees assigned to more than one project.",
    hints: [`You need employees who appear in emp_projects more than once.`, `GROUP BY emp_id in emp_projects, then filter groups with HAVING.`, `HAVING COUNT(ep.project_id) > 1`],
    answer: `SELECT e.first_name, e.last_name, COUNT(ep.project_id) AS project_count
FROM employees e
JOIN emp_projects ep ON e.emp_id = ep.emp_id
GROUP BY e.emp_id
HAVING COUNT(ep.project_id) > 1
ORDER BY project_count DESC;`
  },
  {
    id: 44, level: "intermediate",
    title: "NOT IN Subquery",
    description: "Find employees who are NOT assigned to any project.",
    hints: [`You want employees who don't appear in another table at all.`, `Use NOT IN with a subquery that returns all emp_ids from emp_projects.`, `WHERE emp_id NOT IN (SELECT DISTINCT emp_id FROM emp_projects)`],
    answer: `SELECT first_name, last_name, job_title
FROM employees
WHERE emp_id NOT IN (SELECT DISTINCT emp_id FROM emp_projects);`
  },
  {
    id: 45, level: "intermediate",
    title: "Total Hours per Project",
    description: "Show total hours logged per project, with project name, sorted descending.",
    hints: [`Add up hours per project, not per employee.`, `GROUP BY project in emp_projects, then SUM the hours. JOIN for the name.`, `GROUP BY p.project_id, p.project_name — SUM(ep.hours)`],
    answer: `SELECT p.project_name, SUM(ep.hours) AS total_hours
FROM emp_projects ep
JOIN projects p ON ep.project_id = p.project_id
GROUP BY p.project_id, p.project_name
ORDER BY total_hours DESC;`
  },
  {
    id: 46, level: "intermediate",
    title: "CASE Expression",
    description: "Classify each employee's salary as 'Low' (<60k), 'Mid' (60k-100k), or 'High' (>100k).",
    hints: [`You need to assign a label based on which range a value falls in.`, `CASE WHEN ... THEN ... ELSE ... END lets you create conditional labels.`, `CASE WHEN salary < 60000 THEN 'Low' WHEN salary <= 100000 THEN 'Mid' ELSE 'High' END`],
    answer: `SELECT first_name, last_name, salary,
  CASE
    WHEN salary < 60000  THEN 'Low'
    WHEN salary <= 100000 THEN 'Mid'
    ELSE 'High'
  END AS salary_band
FROM employees;`
  },
  {
    id: 47, level: "intermediate",
    title: "String Functions",
    description: "Show each employee's name in UPPER case and the length of their email address.",
    hints: [`You need to transform text columns and measure length.`, `UPPER() converts to uppercase. LENGTH() counts characters.`, `SELECT UPPER(first_name), UPPER(last_name), LENGTH(email) FROM employees;`],
    answer: `SELECT UPPER(first_name) AS first, UPPER(last_name) AS last,
       LENGTH(email) AS email_length
FROM employees;`
  },
  {
    id: 48, level: "intermediate",
    title: "Date Functions",
    description: "Calculate how many years each employee has worked (tenure in years).",
    hints: [`You need to compute tenure from a date stored as text.`, `strftime('%Y', ...) extracts the year. Subtract hire year from the current year.`, `strftime('%Y', 'now') - strftime('%Y', hire_date) AS tenure_years`],
    answer: `SELECT first_name, last_name, hire_date,
       (strftime('%Y', 'now') - strftime('%Y', hire_date)) AS tenure_years
FROM employees
ORDER BY tenure_years DESC;`
  },
  {
    id: 49, level: "intermediate",
    title: "Highest Paid per Department",
    description: "Find the highest-paid employee in each department.",
    hints: [`You need the single highest salary within each department.`, `Use a correlated subquery to find MAX salary per dept, then match it.`, `WHERE e.salary = (SELECT MAX(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id)`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name, e.salary
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
WHERE e.salary = (
  SELECT MAX(e2.salary)
  FROM employees e2
  WHERE e2.dept_id = e.dept_id
)
ORDER BY e.salary DESC;`
  },
  {
    id: 50, level: "intermediate",
    title: "UNION — Managers Across Tables",
    description: "Combine a list of all manager_ids from both employees and departments into one unique list.",
    hints: [`You need rows from one table that have no match in another.`, `LEFT JOIN the second table, then filter for NULL on its key column.`, `LEFT JOIN emp_projects ep ON d.dept_id = ... WHERE ep.emp_id IS NULL`],
    answer: `SELECT manager_id AS id, 'employee manager' AS source
FROM employees WHERE manager_id IS NOT NULL
UNION
SELECT manager_id, 'dept manager'
FROM departments WHERE manager_id IS NOT NULL;`
  },
  {
    id: 51, level: "intermediate",
    title: "Project Budget vs Dept Budget",
    description: "Compare each project's budget to its department's total budget.",
    hints: [`You're connecting three tables — chain your JOINs.`, `Join employees to emp_projects, then emp_projects to projects.`, `JOIN emp_projects ep ON e.emp_id = ep.emp_id JOIN projects p ON ep.project_id = p.project_id`],
    answer: `SELECT p.project_name, p.budget AS project_budget,
       d.dept_name, d.budget AS dept_budget,
       ROUND(p.budget * 100.0 / d.budget, 1) AS pct_of_dept
FROM projects p
JOIN departments d ON p.dept_id = d.dept_id
ORDER BY pct_of_dept DESC;`
  },
  {
    id: 52, level: "intermediate",
    title: "EXISTS Subquery",
    description: "Find departments that have at least one project.",
    hints: [`You need a running total — each row's value plus all previous rows.`, `Window functions with SUM() OVER (ORDER BY ...) compute running totals.`, `SUM(salary) OVER (ORDER BY emp_id) AS running_total`],
    answer: `SELECT dept_name, location
FROM departments d
WHERE EXISTS (
  SELECT 1 FROM projects p WHERE p.dept_id = d.dept_id
);`
  },
  {
    id: 53, level: "intermediate",
    title: "Salary Percentile Bucket",
    description: "Divide employees into salary quartiles (4 groups) using NTILE logic via CASE.",
    hints: [`You want to compare each row's salary to the department average.`, `AVG() OVER (PARTITION BY dept_id) computes the average within each department.`, `AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg`],
    answer: `SELECT first_name, last_name, salary,
  CASE
    WHEN salary <= (SELECT salary FROM employees ORDER BY salary LIMIT 1 OFFSET (SELECT COUNT(*)/4 FROM employees)) THEN 'Q1'
    WHEN salary <= (SELECT salary FROM employees ORDER BY salary LIMIT 1 OFFSET (SELECT COUNT(*)/2 FROM employees)) THEN 'Q2'
    WHEN salary <= (SELECT salary FROM employees ORDER BY salary LIMIT 1 OFFSET (SELECT COUNT()*3/4 FROM employees)) THEN 'Q3'
    ELSE 'Q4'
  END AS quartile
FROM employees
ORDER BY salary;`
  },
  {
    id: 54, level: "intermediate",
    title: "Dept with No Projects",
    description: "List departments that have no associated projects.",
    hints: [`You need a position number within each group.`, `RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) numbers rows within each dept.`, `RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank`],
    answer: `SELECT d.dept_name, d.location
FROM departments d
LEFT JOIN projects p ON d.dept_id = p.dept_id
WHERE p.project_id IS NULL;`
  },
  {
    id: 55, level: "intermediate",
    title: "Multiple Aggregates per Group",
    description: "For each department: count employees, total salary, average salary, min and max salary.",
    hints: [`You need the value from the previous row.`, `LAG(salary) OVER (ORDER BY emp_id) gives you the previous row's salary.`, `LAG(salary, 1) OVER (ORDER BY emp_id) AS prev_salary`],
    answer: `SELECT d.dept_name,
       COUNT(e.emp_id) AS emp_count,
       SUM(e.salary) AS total_salary,
       ROUND(AVG(e.salary), 0) AS avg_salary,
       MIN(e.salary) AS min_salary,
       MAX(e.salary) AS max_salary
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY total_salary DESC;`
  },
  {
    id: 56, level: "intermediate",
    title: "Filter After Aggregation",
    description: "Show departments where the average salary is greater than 80,000.",
    hints: [`Extract just the year portion from a date string.`, `strftime('%Y', hire_date) gives the year. GROUP BY it.`, `GROUP BY strftime('%Y', hire_date)`],
    answer: `SELECT d.dept_name, ROUND(AVG(e.salary), 0) AS avg_salary
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING AVG(e.salary) > 80000
ORDER BY avg_salary DESC;`
  },
  {
    id: 57, level: "intermediate",
    title: "INSERT a New Employee",
    description: "Insert a new employee: John Doe, email john.doe@corp.com, Engineer in dept 1, salary 75000.",
    hints: [`You need to combine results from two queries into one list.`, `UNION ALL stacks result sets. What two groups are you combining?`, `SELECT ... FROM projects WHERE status = 'active' UNION ALL SELECT ... WHERE status = 'completed'`],
    answer: `INSERT INTO employees (first_name, last_name, email, hire_date, job_title, dept_id, salary, status)
VALUES ('John', 'Doe', 'john.doe@corp.com', '2024-01-15', 'Software Engineer', 1, 75000, 'active');`
  },
  {
    id: 58, level: "intermediate",
    title: "UPDATE Salary",
    description: "Give a 10% raise to all employees in the Engineering department (dept_id = 1).",
    hints: [`You want names that exist in one list but not another.`, `EXCEPT removes rows that appear in the second query's result.`, `SELECT first_name FROM employees ... EXCEPT SELECT ...`],
    answer: `UPDATE employees
SET salary = salary * 1.10
WHERE dept_id = 1;`
  },
  {
    id: 59, level: "intermediate",
    title: "DELETE Inactive Employees",
    description: "Delete all employees with status = 'inactive'.",
    hints: [`You need to conditionally replace NULL with a fallback value.`, `COALESCE(value, fallback) returns the first non-NULL argument.`, `COALESCE(manager_id, 'No Manager')`],
    answer: `DELETE FROM employees WHERE status = 'inactive';`
  },
  {
    id: 60, level: "intermediate",
    title: "COALESCE for Nulls",
    description: "Show employee names and their manager_id — replace NULL manager_id with 0.",
    hints: [`Count only rows that match a condition, not all rows.`, `SUM(CASE WHEN condition THEN 1 ELSE 0 END) counts matching rows.`, `SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END)`],
    answer: `SELECT first_name, last_name,
       COALESCE(manager_id, 0) AS manager_id
FROM employees;`
  },
  {
    id: 61, level: "intermediate",
    title: "Count Employees in Each Project",
    description: "For each project, count how many employees are assigned to it.",
    hints: [`You need a temporary named result you can reference in the same query.`, `A CTE (WITH clause) lets you name a subquery and use it like a table.`, `WITH cte AS (SELECT ...) SELECT * FROM cte ...`],
    answer: `SELECT p.project_name, COUNT(ep.emp_id) AS emp_count
FROM projects p
LEFT JOIN emp_projects ep ON p.project_id = ep.project_id
GROUP BY p.project_id, p.project_name
ORDER BY emp_count DESC;`
  },
  {
    id: 62, level: "intermediate",
    title: "Subquery in FROM",
    description: "Find departments where the average salary is below the company average, using a derived table.",
    hints: [`Total hours worked per employee across all projects.`, `GROUP BY emp_id in emp_projects, SUM hours. JOIN for employee name.`, `GROUP BY e.emp_id — SUM(ep.hours) AS total_hours`],
    answer: `SELECT dept_name, avg_sal
FROM (
  SELECT d.dept_name, AVG(e.salary) AS avg_sal
  FROM employees e
  JOIN departments d ON e.dept_id = d.dept_id
  GROUP BY d.dept_id, d.dept_name
) AS dept_avg
WHERE avg_sal < (SELECT AVG(salary) FROM employees)
ORDER BY avg_sal;`
  },
  {
    id: 63, level: "intermediate",
    title: "Salary History for Employee",
    description: "Show the full salary history for employee ID 3 (Rahul Gupta), ordered by date.",
    hints: [`You need the department with the single highest average salary.`, `Compute avg salary per dept, order descending, take just one row.`, `ORDER BY avg_salary DESC LIMIT 1`],
    answer: `SELECT s.from_date, s.to_date, s.amount,
       COALESCE(s.to_date, 'current') AS period_end
FROM salaries s
WHERE s.emp_id = 3
ORDER BY s.from_date;`
  },
  {
    id: 64, level: "intermediate",
    title: "CROSS JOIN",
    description: "Create a combination of all departments and all project statuses using CROSS JOIN.",
    hints: [`Compare each employee's salary to their own department's average.`, `Use a correlated subquery in SELECT to compute AVG per dept inline.`, `SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id`],
    answer: `SELECT d.dept_name, s.status_type
FROM departments d
CROSS JOIN (
  SELECT 'active' AS status_type
  UNION SELECT 'completed'
  UNION SELECT 'on-hold'
) s
ORDER BY d.dept_name, s.status_type;`
  },
  {
    id: 65, level: "intermediate",
    title: "Role Distribution in Projects",
    description: "Show how many employees serve in each role across all projects.",
    hints: [`You want every combination of employees and projects they haven't done.`, `CROSS JOIN all employees with all projects, then LEFT JOIN emp_projects and filter NULLs.`, `CROSS JOIN projects p LEFT JOIN emp_projects ep ON ... WHERE ep.emp_id IS NULL`],
    answer: `SELECT role, COUNT(*) AS emp_count, SUM(hours) AS total_hours
FROM emp_projects
GROUP BY role
ORDER BY emp_count DESC;`
  },
  {
    id: 66, level: "intermediate",
    title: "Employees and Project Count",
    description: "Show each employee's name and the number of projects they're on (include those with 0 projects).",
    hints: [`Classify employees based on their years of service.`, `Calculate tenure first, then use CASE to assign categories.`, `CASE WHEN tenure >= 7 THEN 'Veteran' WHEN tenure >= 3 THEN 'Experienced' ELSE 'New' END`],
    answer: `SELECT e.first_name, e.last_name,
       COUNT(ep.project_id) AS project_count
FROM employees e
LEFT JOIN emp_projects ep ON e.emp_id = ep.emp_id
GROUP BY e.emp_id
ORDER BY project_count DESC;`
  },
  {
    id: 67, level: "intermediate",
    title: "SUBSTR and INSTR",
    description: "Extract the domain part from each employee's email address.",
    hints: [`You want departments without any active projects.`, `LEFT JOIN departments to projects filtered to active. Look for NULLs.`, `LEFT JOIN projects p ON d.dept_id = p.dept_id AND p.status = 'active' WHERE p.project_id IS NULL`],
    answer: `SELECT first_name, last_name, email,
       SUBSTR(email, INSTR(email, '@') + 1) AS email_domain
FROM employees;`
  },
  {
    id: 68, level: "intermediate",
    title: "Year-wise Hiring Count",
    description: "Count how many employees were hired each year, ordered by year.",
    hints: [`Find the latest salary record per employee.`, `In the salaries table, the current record has NULL in to_date.`, `WHERE to_date IS NULL`],
    answer: `SELECT strftime('%Y', hire_date) AS hire_year,
       COUNT(*) AS hires
FROM employees
GROUP BY hire_year
ORDER BY hire_year;`
  },
  {
    id: 69, level: "intermediate",
    title: "Dept Manager Names",
    description: "For each department, show the department name and its manager's full name.",
    hints: [`You need a position number that restarts for each group.`, `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY hire_date) numbers within each dept.`, `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY hire_date ASC)`],
    answer: `SELECT d.dept_name, d.location,
       e.first_name || ' ' || e.last_name AS manager_name,
       e.job_title
FROM departments d
LEFT JOIN employees e ON d.manager_id = e.emp_id;`
  },
  {
    id: 70, level: "intermediate",
    title: "Running Total",
    description: "Show cumulative salary expenditure ordered by emp_id (running total of salaries).",
    hints: [`Compare monthly totals — this means grouping by year and month.`, `Use strftime('%Y-%m', hire_date) to get year-month groups.`, `GROUP BY strftime('%Y-%m', hire_date)`],
    answer: `SELECT emp_id, first_name, last_name, salary,
  (SELECT SUM(e2.salary) FROM employees e2 WHERE e2.emp_id <= e1.emp_id) AS running_total
FROM employees e1
ORDER BY emp_id;`
  },

  // ═══════════════════════════════════════════════
  //  ADVANCED (71–100)
  // ═══════════════════════════════════════════════

  {
    id: 71, level: "advanced",
    title: "CTE — Basic",
    description: "Use a CTE (WITH clause) to find employees earning above the average salary.",
    hints: [`You need the previous employee's salary to compare.`, `LAG() is a window function that looks at the row behind the current one.`, `LAG(salary) OVER (ORDER BY emp_id) — then filter WHERE current > previous`],
    answer: `WITH avg_salary AS (
  SELECT AVG(salary) AS avg_sal FROM employees
)
SELECT e.first_name, e.last_name, e.salary,
       ROUND(e.salary - avg_salary.avg_sal, 2) AS above_avg_by
FROM employees e, avg_salary
WHERE e.salary > avg_salary.avg_sal
ORDER BY e.salary DESC;`
  },
  {
    id: 72, level: "advanced",
    title: "CTE — Chain Multiple",
    description: "Use two CTEs: first compute dept averages, then find depts with above-company-average salaries.",
    hints: [`Build the result in stages using CTEs.`, `One CTE per calculation, then JOIN them all at the end.`, `WITH a AS (...), b AS (...) SELECT ... FROM a JOIN b ON ...`],
    answer: `WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_sal
  FROM employees
  GROUP BY dept_id
),
company_avg AS (
  SELECT AVG(salary) AS co_avg FROM employees
)
SELECT d.dept_name, ROUND(da.avg_sal, 0) AS dept_avg_salary
FROM dept_avg da
JOIN departments d ON da.dept_id = d.dept_id
CROSS JOIN company_avg ca
WHERE da.avg_sal > ca.co_avg
ORDER BY dept_avg_salary DESC;`
  },
  {
    id: 73, level: "advanced",
    title: "Recursive CTE — Org Chart",
    description: "Use a recursive CTE to display the management hierarchy starting from top-level managers.",
    hints: [`You want to include the total in every row alongside individual values.`, `Window SUM without PARTITION includes all rows — it's the grand total.`, `SUM(salary) OVER () AS company_total`],
    answer: `WITH RECURSIVE org_chart AS (
  -- Base: top-level (no manager)
  SELECT emp_id, first_name, last_name, manager_id, job_title, 0 AS level
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive: find their reports
  SELECT e.emp_id, e.first_name, e.last_name, e.manager_id, e.job_title, oc.level + 1
  FROM employees e
  JOIN org_chart oc ON e.manager_id = oc.emp_id
)
SELECT level,
       substr('          ', 1, level * 3) || first_name || ' ' || last_name AS name,
       job_title
FROM org_chart
ORDER BY level, emp_id;`
  },
  {
    id: 74, level: "advanced",
    title: "Window Function — ROW_NUMBER",
    description: "Rank employees within each department by salary (highest = rank 1).",
    hints: [`The manager is also an employee — think recursively or use a self-join.`, `Join employees to itself twice to get manager's manager.`, `JOIN employees m ON e.manager_id = m.emp_id JOIN employees gm ON m.manager_id = gm.emp_id`],
    answer: `SELECT first_name, last_name, dept_id, salary,
  ROW_NUMBER() OVER (
    PARTITION BY dept_id
    ORDER BY salary DESC
  ) AS salary_rank
FROM employees
ORDER BY dept_id, salary_rank;`
  },
  {
    id: 75, level: "advanced",
    title: "Window — RANK vs DENSE_RANK",
    description: "Show the difference between RANK and DENSE_RANK for salary ranking within departments.",
    hints: [`You need the employee immediately before and after in salary order.`, `LAG and LEAD window functions look behind and ahead in the ordered result.`, `LAG(first_name) OVER (ORDER BY salary) — LEAD(first_name) OVER (ORDER BY salary)`],
    answer: `SELECT first_name, last_name, dept_id, salary,
  RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk,
  DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dense_rnk
FROM employees
ORDER BY dept_id, salary DESC;`
  },
  {
    id: 76, level: "advanced",
    title: "Window — LAG / LEAD",
    description: "For each employee (ordered by hire_date), show the previous employee's hire_date using LAG.",
    hints: [`Running totals restart for each department.`, `PARTITION BY dept_id inside the window function resets the running sum.`, `SUM(salary) OVER (PARTITION BY dept_id ORDER BY emp_id)`],
    answer: `SELECT emp_id, first_name, last_name, hire_date,
  LAG(hire_date, 1) OVER (ORDER BY hire_date) AS prev_hire_date,
  LEAD(hire_date, 1) OVER (ORDER BY hire_date) AS next_hire_date
FROM employees
ORDER BY hire_date;`
  },
  {
    id: 77, level: "advanced",
    title: "Window — Running Total Salary",
    description: "Compute a running (cumulative) total of salaries ordered by hire_date.",
    hints: [`You need the difference between the current salary and the department's top salary.`, `FIRST_VALUE() OVER (PARTITION BY dept_id ORDER BY salary DESC) gives the max.`, `FIRST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary DESC) - salary`],
    answer: `SELECT first_name, last_name, hire_date, salary,
  SUM(salary) OVER (
    ORDER BY hire_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total
FROM employees
ORDER BY hire_date;`
  },
  {
    id: 78, level: "advanced",
    title: "Window — Moving Average",
    description: "Calculate a 3-employee moving average of salary (ordered by emp_id).",
    hints: [`A moving average looks at the current row and the two before it.`, `Use ROWS BETWEEN 2 PRECEDING AND CURRENT ROW in your window frame.`, `AVG(salary) OVER (ORDER BY emp_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`],
    answer: `SELECT emp_id, first_name, last_name, salary,
  ROUND(AVG(salary) OVER (
    ORDER BY emp_id
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ), 2) AS moving_avg_3
FROM employees
ORDER BY emp_id;`
  },
  {
    id: 79, level: "advanced",
    title: "Top N per Group",
    description: "Find the top 2 highest-paid employees in each department.",
    hints: [`You need the top 2 per department — not the top 2 overall.`, `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) — then filter rn <= 2.`, `WHERE rn <= 2 after wrapping in a CTE`],
    answer: `WITH ranked AS (
  SELECT first_name, last_name, dept_id, salary,
    ROW_NUMBER() OVER (
      PARTITION BY dept_id ORDER BY salary DESC
    ) AS rn
  FROM employees
)
SELECT r.first_name, r.last_name, d.dept_name, r.salary, r.rn
FROM ranked r
JOIN departments d ON r.dept_id = d.dept_id
WHERE r.rn <= 2
ORDER BY d.dept_name, r.rn;`
  },
  {
    id: 80, level: "advanced",
    title: "Pivot-style Query",
    description: "Show count of employees per department per status as columns (active vs inactive) using CASE.",
    hints: [`Turn status values into columns using conditional aggregation.`, `SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) creates an 'active' column.`, `GROUP BY dept — SUM CASE for active, SUM CASE for inactive`],
    answer: `SELECT d.dept_name,
  SUM(CASE WHEN e.status = 'active'   THEN 1 ELSE 0 END) AS active,
  SUM(CASE WHEN e.status = 'inactive' THEN 1 ELSE 0 END) AS inactive,
  COUNT(e.emp_id) AS total
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY total DESC;`
  },
  {
    id: 81, level: "advanced",
    title: "FIRST_VALUE / LAST_VALUE",
    description: "For each employee, show the highest salary in their department using FIRST_VALUE window function.",
    hints: [`FIRST_VALUE picks the first value in a window partition.`, `PARTITION BY dept_id ORDER BY salary DESC — the first value is the highest.`, `FIRST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary DESC)`],
    answer: `SELECT first_name, last_name, dept_id, salary,
  FIRST_VALUE(salary) OVER (
    PARTITION BY dept_id
    ORDER BY salary DESC
  ) AS dept_max_salary,
  salary - FIRST_VALUE(salary) OVER (
    PARTITION BY dept_id ORDER BY salary DESC
  ) AS gap_from_top
FROM employees
ORDER BY dept_id, salary DESC;`
  },
  {
    id: 82, level: "advanced",
    title: "Salary Growth Rate",
    description: "For each employee in the salaries table, calculate their salary growth % from their first to their latest salary.",
    hints: [`You need the first and last salary records per employee.`, `Use MIN and MAX on from_date to identify first and last periods, then JOIN back.`, `JOIN salaries on emp_id AND from_date = MIN(from_date) for first, MAX for last`],
    answer: `WITH salary_bounds AS (
  SELECT emp_id,
    MIN(from_date) AS first_date,
    MAX(from_date) AS last_date
  FROM salaries
  GROUP BY emp_id
),
first_sal AS (
  SELECT s.emp_id, s.amount AS first_salary
  FROM salaries s
  JOIN salary_bounds sb ON s.emp_id = sb.emp_id AND s.from_date = sb.first_date
),
last_sal AS (
  SELECT s.emp_id, s.amount AS last_salary
  FROM salaries s
  JOIN salary_bounds sb ON s.emp_id = sb.emp_id AND s.from_date = sb.last_date
)
SELECT e.first_name, e.last_name,
       fs.first_salary, ls.last_salary,
       ROUND((ls.last_salary - fs.first_salary) * 100.0 / fs.first_salary, 1) AS growth_pct
FROM first_sal fs
JOIN last_sal ls ON fs.emp_id = ls.emp_id
JOIN employees e ON e.emp_id = fs.emp_id
ORDER BY growth_pct DESC;`
  },
  {
    id: 83, level: "advanced",
    title: "Employees on All Active Projects of Their Dept",
    description: "Find employees who are assigned to every active project belonging to their department.",
    hints: [`You want employees assigned to every active project in their own department.`, `Use NOT EXISTS twice: no dept project exists that the employee is NOT on.`, `WHERE NOT EXISTS (SELECT 1 FROM projects p WHERE p.dept_id = e.dept_id AND NOT EXISTS (SELECT 1 FROM emp_projects ep WHERE ep.emp_id = e.emp_id AND ep.project_id = p.project_id))`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
WHERE NOT EXISTS (
  SELECT 1 FROM projects p
  WHERE p.dept_id = e.dept_id AND p.status = 'active'
  AND NOT EXISTS (
    SELECT 1 FROM emp_projects ep
    WHERE ep.emp_id = e.emp_id AND ep.project_id = p.project_id
  )
)
AND EXISTS (SELECT 1 FROM projects p2 WHERE p2.dept_id = e.dept_id AND p2.status = 'active');`
  },
  {
    id: 84, level: "advanced",
    title: "CREATE TABLE + INSERT",
    description: "Create a new table 'performance_reviews' with emp_id, review_date, score (1-5), comments, then insert 3 rows.",
    hints: [`You need to create a table first, then populate it, then query it.`, `CREATE TABLE IF NOT EXISTS ... then INSERT multiple rows ... then SELECT *.`, `CREATE TABLE performance_reviews (...); INSERT INTO ... VALUES (...), (...); SELECT * FROM performance_reviews;`],
    answer: `CREATE TABLE IF NOT EXISTS performance_reviews (
  review_id   INTEGER PRIMARY KEY,
  emp_id      INTEGER REFERENCES employees(emp_id),
  review_date TEXT NOT NULL,
  score       INTEGER CHECK(score BETWEEN 1 AND 5),
  comments    TEXT
);

INSERT INTO performance_reviews (emp_id, review_date, score, comments) VALUES
  (1, '2024-01-15', 5, 'Exceptional performance on Cloud Migration'),
  (2, '2024-01-16', 4, 'Strong backend contributions'),
  (3, '2024-01-17', 5, 'Outstanding leadership and technical guidance');

SELECT * FROM performance_reviews;`
  },
  {
    id: 85, level: "advanced",
    title: "CREATE VIEW",
    description: "Create a view called 'emp_dept_view' that shows emp_id, full_name, dept_name, salary, and status.",
    hints: [`A view is like a saved SELECT query you can query like a table.`, `CREATE VIEW name AS SELECT ... — then query the view with SELECT *.`, `CREATE VIEW IF NOT EXISTS emp_dept_view AS SELECT ... — then SELECT * FROM emp_dept_view;`],
    answer: `CREATE VIEW IF NOT EXISTS emp_dept_view AS
SELECT e.emp_id,
       e.first_name || ' ' || e.last_name AS full_name,
       d.dept_name,
       e.salary,
       e.status
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id;

SELECT * FROM emp_dept_view LIMIT 15;`
  },
  {
    id: 86, level: "advanced",
    title: "CREATE INDEX",
    description: "Create an index on employees(dept_id) to speed up department lookups, then query using it.",
    hints: [`An index speeds up lookups on frequently filtered columns.`, `CREATE INDEX idx_name ON table(column); — then use EXPLAIN QUERY PLAN.`, `CREATE INDEX IF NOT EXISTS idx_emp_dept ON employees(dept_id);`],
    answer: `CREATE INDEX IF NOT EXISTS idx_emp_dept ON employees(dept_id);
CREATE INDEX IF NOT EXISTS idx_emp_salary ON employees(salary);

EXPLAIN QUERY PLAN
SELECT * FROM employees WHERE dept_id = 1 AND salary > 80000;`
  },
  {
    id: 87, level: "advanced",
    title: "Transaction — Atomic Transfer",
    description: "Use a transaction to: update an employee's dept_id from 1 to 7, and log the change — roll back if anything fails.",
    hints: [`Multiple statements should either all succeed or all fail together.`, `Wrap them in BEGIN TRANSACTION ... COMMIT — or ROLLBACK on failure.`, `BEGIN TRANSACTION; UPDATE ...; INSERT ...; COMMIT;`],
    answer: `BEGIN TRANSACTION;

UPDATE employees
SET dept_id = 7
WHERE emp_id = 32;

INSERT INTO emp_projects (emp_id, project_id, role, hours)
VALUES (32, 5, 'Data Engineer', 80)
ON CONFLICT (emp_id, project_id) DO NOTHING;

COMMIT;

SELECT emp_id, first_name, dept_id FROM employees WHERE emp_id = 32;`
  },
  {
    id: 88, level: "advanced",
    title: "UPSERT (INSERT OR REPLACE)",
    description: "Insert a new salary record for emp_id 1, or update it if it already exists for that period.",
    hints: [`You want to insert a row but update it instead if a conflict occurs.`, `INSERT ... ON CONFLICT (key) DO UPDATE SET column = excluded.column.`, `ON CONFLICT (salary_id) DO UPDATE SET amount = excluded.amount`],
    answer: `INSERT INTO salaries (salary_id, emp_id, amount, from_date, to_date)
VALUES (99, 1, 92000, '2024-03-12', NULL)
ON CONFLICT (salary_id) DO UPDATE SET
  amount   = excluded.amount,
  from_date = excluded.from_date,
  to_date   = excluded.to_date;

SELECT * FROM salaries WHERE emp_id = 1;`
  },
  {
    id: 89, level: "advanced",
    title: "EXCEPT / INTERSECT",
    description: "Find employee IDs who have a salary record but are NOT assigned to any project (EXCEPT).",
    hints: [`You want IDs that appear in one set but not another.`, `EXCEPT removes any rows from the first result that also appear in the second.`, `SELECT emp_id FROM salaries EXCEPT SELECT emp_id FROM emp_projects`],
    answer: `SELECT emp_id FROM salaries
EXCEPT
SELECT emp_id FROM emp_projects;`
  },
  {
    id: 90, level: "advanced",
    title: "Correlated Subquery",
    description: "For each employee, show whether their salary is above or below the average in their own department.",
    hints: [`Compare each salary to the average of just that employee's department.`, `A correlated subquery inside SELECT recalculates AVG for each row's dept_id.`, `SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name, e.salary,
  ROUND((SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id), 0) AS dept_avg,
  CASE
    WHEN e.salary >= (SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id)
    THEN 'Above Average'
    ELSE 'Below Average'
  END AS vs_dept_avg
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
ORDER BY d.dept_name, e.salary DESC;`
  },
  {
    id: 91, level: "advanced",
    title: "String Aggregation",
    description: "For each department, list all employee names as a comma-separated string.",
    hints: [`You need all names per department as a single comma-separated string.`, `GROUP_CONCAT() in SQLite concatenates values within a group.`, `GROUP_CONCAT(e.first_name || ' ' || e.last_name, ', ')`],
    answer: `SELECT d.dept_name,
       GROUP_CONCAT(e.first_name || ' ' || e.last_name, ', ') AS employee_list,
       COUNT(e.emp_id) AS total
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY total DESC;`
  },
  {
    id: 92, level: "advanced",
    title: "Detect Duplicate Emails",
    description: "Find any duplicate email addresses in the employees table.",
    hints: [`You're looking for email values that appear more than once.`, `GROUP BY email, then use HAVING COUNT(*) > 1 to find duplicates.`, `GROUP BY email HAVING COUNT(*) > 1`],
    answer: `SELECT email, COUNT(*) AS occurrences
FROM employees
WHERE email IS NOT NULL
GROUP BY email
HAVING COUNT(*) > 1;`
  },
  {
    id: 93, level: "advanced",
    title: "Department Salary Percentile",
    description: "For each employee, calculate what percentile of their department's salary distribution they fall in.",
    hints: [`Percentile = what fraction of the group is below you.`, `Count employees with lower salary in same dept / total in dept * 100.`, `100.0 * (SELECT COUNT(*) FROM employees e2 WHERE e2.dept_id = e.dept_id AND e2.salary < e.salary) / (SELECT COUNT(*) FROM employees e3 WHERE e3.dept_id = e.dept_id)`],
    answer: `SELECT e.first_name, e.last_name, d.dept_name, e.salary,
  ROUND(
    100.0 * (
      SELECT COUNT(*) FROM employees e2
      WHERE e2.dept_id = e.dept_id AND e2.salary < e.salary
    ) / (
      SELECT COUNT(*) FROM employees e3 WHERE e3.dept_id = e.dept_id
    ), 1
  ) AS percentile_in_dept
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
ORDER BY d.dept_name, percentile_in_dept DESC;`
  },
  {
    id: 94, level: "advanced",
    title: "Most Expensive Active Project per Dept",
    description: "Find the most expensive active project for each department.",
    hints: [`You need the single most expensive active project per department.`, `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY budget DESC) — filter rn = 1.`, `WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY budget DESC) AS rn FROM projects WHERE status = 'active') SELECT * FROM ranked WHERE rn = 1`],
    answer: `WITH ranked_projects AS (
  SELECT p.*,
    ROW_NUMBER() OVER (
      PARTITION BY p.dept_id
      ORDER BY p.budget DESC
    ) AS rn
  FROM projects p
  WHERE p.status = 'active'
)
SELECT d.dept_name, rp.project_name, rp.budget, rp.start_date
FROM ranked_projects rp
JOIN departments d ON rp.dept_id = d.dept_id
WHERE rp.rn = 1
ORDER BY rp.budget DESC;`
  },
  {
    id: 95, level: "advanced",
    title: "Employee Attrition Analysis",
    description: "Show how many employees were hired vs are currently inactive per year of hire.",
    hints: [`Group hires by year and check how many are now inactive.`, `strftime('%Y', hire_date) extracts the year. SUM CASE counts inactives.`, `GROUP BY strftime('%Y', hire_date) — SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END)`],
    answer: `SELECT strftime('%Y', hire_date) AS hire_year,
       COUNT(*) AS total_hired,
       SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) AS now_inactive,
       ROUND(100.0 * SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) / COUNT(*), 1) AS attrition_pct
FROM employees
GROUP BY hire_year
ORDER BY hire_year;`
  },
  {
    id: 96, level: "advanced",
    title: "Multi-level Aggregation",
    description: "Show total, average, and median project budget for each department.",
    hints: [`You need count, total, and average project budget per department.`, `GROUP BY dept_id in projects gives you COUNT, SUM, AVG. JOIN for dept name.`, `SELECT dept_id, COUNT(*), SUM(budget), AVG(budget) FROM projects GROUP BY dept_id`],
    answer: `WITH proj_stats AS (
  SELECT dept_id,
    COUNT(*) AS proj_count,
    SUM(budget) AS total_budget,
    AVG(budget) AS avg_budget
  FROM projects
  GROUP BY dept_id
)
SELECT d.dept_name,
       ps.proj_count,
       ROUND(ps.total_budget, 0) AS total_budget,
       ROUND(ps.avg_budget, 0) AS avg_budget
FROM proj_stats ps
JOIN departments d ON ps.dept_id = d.dept_id
ORDER BY total_budget DESC;`
  },
  {
    id: 97, level: "advanced",
    title: "Find Employees with Salary Dip",
    description: "Using the salaries table, find employees whose salary ever decreased between two consecutive records.",
    hints: [`You need consecutive salary records per employee to find decreases.`, `Self-join salaries on emp_id where the second record's date is the next one after the first.`, `JOIN salaries s2 ON s1.emp_id = s2.emp_id AND s2.from_date > s1.from_date AND NOT EXISTS (... between ...)`],
    answer: `SELECT e.first_name, e.last_name,
       s1.from_date AS period1_start, s1.amount AS old_salary,
       s2.from_date AS period2_start, s2.amount AS new_salary,
       s2.amount - s1.amount AS change
FROM salaries s1
JOIN salaries s2 ON s1.emp_id = s2.emp_id
  AND s2.from_date > s1.from_date
  AND NOT EXISTS (
    SELECT 1 FROM salaries s3
    WHERE s3.emp_id = s1.emp_id
      AND s3.from_date > s1.from_date
      AND s3.from_date < s2.from_date
  )
JOIN employees e ON e.emp_id = s1.emp_id
WHERE s2.amount < s1.amount;`
  },
  {
    id: 98, level: "advanced",
    title: "Project Timeline Overlap",
    description: "Find pairs of projects in the same department whose timelines overlap.",
    hints: [`Two projects overlap if one starts before the other ends — and vice versa.`, `Self-join projects on dept_id where p1.project_id < p2.project_id. Check the overlap condition.`, `WHERE p1.start_date <= COALESCE(p2.end_date, '2099-12-31') AND COALESCE(p1.end_date, '2099-12-31') >= p2.start_date`],
    answer: `SELECT p1.project_name AS project_a,
       p2.project_name AS project_b,
       d.dept_name,
       p1.start_date AS a_start, COALESCE(p1.end_date, '2099-12-31') AS a_end,
       p2.start_date AS b_start, COALESCE(p2.end_date, '2099-12-31') AS b_end
FROM projects p1
JOIN projects p2 ON p1.dept_id = p2.dept_id AND p1.project_id < p2.project_id
JOIN departments d ON p1.dept_id = d.dept_id
WHERE p1.start_date <= COALESCE(p2.end_date, '2099-12-31')
  AND COALESCE(p1.end_date, '2099-12-31') >= p2.start_date
ORDER BY d.dept_name;`
  },
  {
    id: 99, level: "advanced",
    title: "Total Employee Cost vs Department Budget",
    description: "For each department, compare total salary cost to budget and flag as 'Over' or 'Under' budget.",
    hints: [`Total all salaries per department and compare to the department budget.`, `SUM(salary) per dept_id in a CTE, then JOIN to departments and compare.`, `CASE WHEN total_salary_cost > d.budget THEN 'Over' ... END`],
    answer: `WITH dept_costs AS (
  SELECT dept_id, SUM(salary) AS total_salary_cost
  FROM employees
  GROUP BY dept_id
)
SELECT d.dept_name, d.budget,
       ROUND(dc.total_salary_cost, 0) AS total_salary_cost,
       ROUND(d.budget - dc.total_salary_cost, 0) AS surplus,
       CASE
         WHEN dc.total_salary_cost > d.budget THEN '🔴 Over Budget'
         WHEN dc.total_salary_cost > d.budget * 0.9 THEN '🟡 Near Limit'
         ELSE '🟢 Under Budget'
       END AS budget_status
FROM departments d
JOIN dept_costs dc ON d.dept_id = dc.dept_id
ORDER BY surplus ASC;`
  },
  {
    id: 100, level: "advanced",
    title: "Full Analytics Dashboard Query",
    description: "A single comprehensive query: for each department, return employee count, avg salary, active project count, total project budget, and highest-paid employee.",
    hints: [`This needs multiple CTEs — one for employee stats, one for top earner, one for project stats.`, `WITH emp_stats AS (...), top_earner AS (...), proj_stats AS (...) — then JOIN all to departments.`, `JOIN emp_stats, top_earner, proj_stats all on dept_id — use COALESCE for departments with no projects.`],
    answer: `WITH emp_stats AS (
  SELECT dept_id,
    COUNT(*) AS emp_count,
    ROUND(AVG(salary), 0) AS avg_salary,
    MAX(salary) AS max_salary,
    MIN(hire_date) AS earliest_hire
  FROM employees
  GROUP BY dept_id
),
top_earner AS (
  SELECT dept_id, first_name || ' ' || last_name AS top_earner_name, salary
  FROM employees e
  WHERE salary = (
    SELECT MAX(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id
  )
  GROUP BY dept_id
),
proj_stats AS (
  SELECT dept_id,
    COUNT(*) AS active_projects,
    SUM(budget) AS total_proj_budget
  FROM projects
  WHERE status = 'active'
  GROUP BY dept_id
)
SELECT d.dept_name, d.location,
       es.emp_count,
       es.avg_salary,
       te.top_earner_name,
       es.max_salary AS top_salary,
       COALESCE(ps.active_projects, 0) AS active_projects,
       COALESCE(ROUND(ps.total_proj_budget, 0), 0) AS total_proj_budget,
       es.earliest_hire
FROM departments d
JOIN emp_stats es ON d.dept_id = es.dept_id
LEFT JOIN top_earner te ON d.dept_id = te.dept_id
LEFT JOIN proj_stats ps ON d.dept_id = ps.dept_id
ORDER BY es.avg_salary DESC;`
  }
];