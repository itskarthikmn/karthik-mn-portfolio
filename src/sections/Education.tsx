import { education } from "../data/profile";
import { Section } from "../components/Section";

export function Education() {
  return (
    <Section id="education" index={5} eyebrow="Education" title={<>Academic <em>record</em></>}>
      <div className="card table-wrap reveal">
        <table className="edu-table">
          <caption className="sr-only">Education history</caption>
          <thead>
            <tr>
              <th scope="col">Qualification</th>
              <th scope="col">Institution</th>
              <th scope="col">Completed</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {education.map((e) => (
              <tr key={e.qualification}>
                <th scope="row" data-label="Qualification">
                  {e.qualification}
                </th>
                <td data-label="Institution">
                  <span className="edu__inst">{e.institution}</span>
                  <span className="edu__board">{e.board}</span>
                </td>
                <td data-label="Completed">{e.period.replace(/^Completed /, "")}</td>
                <td data-label="Result">
                  <span className="result-pill">{e.result}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
