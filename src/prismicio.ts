import {
	createClient as baseCreateClient,
	type ClientConfig,
} from "@prismicio/client"
import { enableAutoPreviews } from "@prismicio/next"
import prismicConfig from "../prismic.config.json"

/**
 * The project's Prismic repository name.
 */
export const repositoryName = prismicConfig.repositoryName

/**
 * The Prismic host the repository lives on, such as `"eu.prismic.io"`. Uses
 * `prismic.io` when not set.
 */
export const { host }: typeof prismicConfig & { host?: string } = prismicConfig

/**
 * Creates a Prismic client for the project's repository. The client is used to
 * query content from the Prismic API.
 *
 * @param config - Configuration for the Prismic client.
 */
export const createClient = (config: ClientConfig = {}) => {
	const client = baseCreateClient(repositoryName, {
		host,
		routes: prismicConfig.routes,
		fetchOptions:
			process.env.NODE_ENV === "production" ?
				{ next: { tags: ["prismic"] }, cache: "force-cache" }
			:	{ next: { revalidate: 5 } },
		...config,
	})

	enableAutoPreviews({ client })

	return client
}
